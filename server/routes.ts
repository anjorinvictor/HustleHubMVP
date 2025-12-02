import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import session from "express-session";
import { storage } from "./storage";
import { registerUserSchema, loginUserSchema, insertGigSchema, insertApplicationSchema } from "@shared/schema";
import { z } from "zod";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import createMemoryStore from "memorystore";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string): Promise<boolean> {
  const [hashedPassword, salt] = stored.split(".");
  const hashedPasswordBuf = Buffer.from(hashedPassword, "hex");
  const suppliedPasswordBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedPasswordBuf, suppliedPasswordBuf);
}

declare module "express-session" {
  interface SessionData {
    userId: string;
  }
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  next();
}

const PLATFORM_FEE_PERCENT = 10;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const MemoryStore = createMemoryStore(session);
  
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "hustlehub-secret-key-change-in-production",
      resave: false,
      saveUninitialized: false,
      store: new MemoryStore({
        checkPeriod: 86400000,
      }),
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
      },
    })
  );

  app.post("/api/auth/register", async (req, res) => {
    try {
      const data = registerUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByEmail(data.email);
      if (existingUser) {
        return res.status(400).json({ message: "Email already registered" });
      }
      
      const hashedPassword = await hashPassword(data.password);
      const user = await storage.createUser({
        ...data,
        password: hashedPassword,
      });
      
      req.session.userId = user.id;
      
      const { password, ...safeUser } = user;
      res.status(201).json(safeUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Registration error:", error);
      res.status(500).json({ message: "Failed to register" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const data = loginUserSchema.parse(req.body);
      
      const user = await storage.getUserByEmail(data.email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      const isValid = await comparePasswords(data.password, user.password);
      if (!isValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      req.session.userId = user.id;
      
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Login error:", error);
      res.status(500).json({ message: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });

  app.patch("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const { skills, bio, name } = req.body;
      const user = await storage.updateUser(req.session.userId!, { skills, bio, name });
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      console.error("Update user error:", error);
      res.status(500).json({ message: "Failed to update user" });
    }
  });

  app.get("/api/gigs", async (req, res) => {
    try {
      const { category, search, authorId } = req.query;
      const gigs = await storage.getGigs({
        category: category as string,
        search: search as string,
        authorId: authorId as string,
      });
      
      const gigsWithAuthors = await Promise.all(
        gigs.map(async (gig) => {
          const author = await storage.getUser(gig.authorId);
          return {
            ...gig,
            author: author ? {
              id: author.id,
              name: author.name,
              role: author.role,
              isVerified: author.isVerified,
            } : null,
          };
        })
      );
      
      res.json(gigsWithAuthors);
    } catch (error) {
      console.error("Get gigs error:", error);
      res.status(500).json({ message: "Failed to get gigs" });
    }
  });

  app.get("/api/gigs/matching", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      const gigs = await storage.getGigsMatchingSkills(user.skills || []);
      
      const gigsWithAuthors = await Promise.all(
        gigs.map(async (gig) => {
          const author = await storage.getUser(gig.authorId);
          return {
            ...gig,
            author: author ? {
              id: author.id,
              name: author.name,
              role: author.role,
              isVerified: author.isVerified,
            } : null,
          };
        })
      );
      
      res.json(gigsWithAuthors);
    } catch (error) {
      console.error("Get matching gigs error:", error);
      res.status(500).json({ message: "Failed to get matching gigs" });
    }
  });

  app.get("/api/gigs/:id", async (req, res) => {
    try {
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      const author = await storage.getUser(gig.authorId);
      res.json({
        ...gig,
        author: author ? {
          id: author.id,
          name: author.name,
          role: author.role,
          isVerified: author.isVerified,
        } : null,
      });
    } catch (error) {
      console.error("Get gig error:", error);
      res.status(500).json({ message: "Failed to get gig" });
    }
  });

  app.post("/api/gigs", requireAuth, async (req, res) => {
    try {
      const data = insertGigSchema.parse(req.body);
      
      const gig = await storage.createGig({
        ...data,
        authorId: req.session.userId!,
      });
      
      res.status(201).json(gig);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: error.errors[0].message });
      }
      console.error("Create gig error:", error);
      res.status(500).json({ message: "Failed to create gig" });
    }
  });

  app.patch("/api/gigs/:id", requireAuth, async (req, res) => {
    try {
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.authorId !== req.session.userId) {
        return res.status(403).json({ message: "Not authorized" });
      }
      
      const { title, description, price, category, skills, status } = req.body;
      const updatedGig = await storage.updateGig(req.params.id, {
        title, description, price, category, skills, status,
      });
      
      res.json(updatedGig);
    } catch (error) {
      console.error("Update gig error:", error);
      res.status(500).json({ message: "Failed to update gig" });
    }
  });

  app.get("/api/gigs/:id/applications", requireAuth, async (req, res) => {
    try {
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.authorId !== req.session.userId) {
        return res.status(403).json({ message: "Not authorized" });
      }
      
      const applications = await storage.getApplicationsByGig(req.params.id);
      
      const applicationsWithUsers = await Promise.all(
        applications.map(async (app) => {
          const applicant = await storage.getUser(app.applicantId);
          return {
            ...app,
            applicant: applicant ? {
              id: applicant.id,
              name: applicant.name,
              email: applicant.email,
              role: applicant.role,
              isVerified: applicant.isVerified,
              skills: applicant.skills,
            } : null,
          };
        })
      );
      
      res.json(applicationsWithUsers);
    } catch (error) {
      console.error("Get applications error:", error);
      res.status(500).json({ message: "Failed to get applications" });
    }
  });

  app.get("/api/applications", requireAuth, async (req, res) => {
    try {
      const applications = await storage.getApplicationsByApplicant(req.session.userId!);
      
      const applicationsWithGigs = await Promise.all(
        applications.map(async (app) => {
          const gig = await storage.getGig(app.gigId);
          const author = gig ? await storage.getUser(gig.authorId) : null;
          return {
            ...app,
            gig: gig ? {
              ...gig,
              author: author ? {
                id: author.id,
                name: author.name,
                role: author.role,
                isVerified: author.isVerified,
              } : null,
            } : null,
          };
        })
      );
      
      res.json(applicationsWithGigs);
    } catch (error) {
      console.error("Get my applications error:", error);
      res.status(500).json({ message: "Failed to get applications" });
    }
  });

  app.post("/api/gigs/:id/apply", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.session.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      if (user.role !== "student") {
        return res.status(403).json({ message: "Only students can apply for gigs" });
      }
      
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.status !== "open") {
        return res.status(400).json({ message: "This gig is no longer accepting applications" });
      }
      
      if (gig.authorId === req.session.userId) {
        return res.status(400).json({ message: "Cannot apply to your own gig" });
      }
      
      const existingApps = await storage.getApplicationsByGig(req.params.id);
      if (existingApps.some(app => app.applicantId === req.session.userId)) {
        return res.status(400).json({ message: "Already applied to this gig" });
      }
      
      const { coverLetter } = req.body;
      const application = await storage.createApplication({
        gigId: req.params.id,
        applicantId: req.session.userId!,
        coverLetter,
      });
      
      res.status(201).json(application);
    } catch (error) {
      console.error("Apply error:", error);
      res.status(500).json({ message: "Failed to apply" });
    }
  });

  app.patch("/api/applications/:id/status", requireAuth, async (req, res) => {
    try {
      const application = await storage.getApplication(req.params.id);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      
      const gig = await storage.getGig(application.gigId);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.authorId !== req.session.userId) {
        return res.status(403).json({ message: "Not authorized" });
      }
      
      const { status } = req.body;
      if (!["pending", "accepted", "rejected"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      
      const updatedApp = await storage.updateApplicationStatus(req.params.id, status);
      
      if (status === "accepted") {
        await storage.updateGig(gig.id, { 
          status: "in_progress",
          assignedTo: application.applicantId,
        });
        
        const existingApps = await storage.getApplicationsByGig(gig.id);
        for (const app of existingApps) {
          if (app.id !== req.params.id && app.status === "pending") {
            await storage.updateApplicationStatus(app.id, "rejected");
          }
        }
      }
      
      res.json(updatedApp);
    } catch (error) {
      console.error("Update application status error:", error);
      res.status(500).json({ message: "Failed to update application" });
    }
  });

  app.get("/api/wallet", requireAuth, async (req, res) => {
    try {
      const balance = await storage.getWalletBalance(req.session.userId!);
      res.json(balance);
    } catch (error) {
      console.error("Get wallet error:", error);
      res.status(500).json({ message: "Failed to get wallet" });
    }
  });

  app.get("/api/wallet/transactions", requireAuth, async (req, res) => {
    try {
      const transactions = await storage.getTransactions(req.session.userId!);
      res.json(transactions);
    } catch (error) {
      console.error("Get transactions error:", error);
      res.status(500).json({ message: "Failed to get transactions" });
    }
  });

  app.post("/api/gigs/:id/pay", requireAuth, async (req, res) => {
    try {
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.authorId !== req.session.userId) {
        return res.status(403).json({ message: "Only the gig owner can pay" });
      }
      
      if (gig.status !== "in_progress") {
        return res.status(400).json({ message: "Gig must be in progress to pay" });
      }
      
      if (!gig.assignedTo) {
        return res.status(400).json({ message: "No freelancer assigned to this gig" });
      }
      
      const existingEscrow = await storage.getTransactions(gig.assignedTo);
      const hasExistingEscrow = existingEscrow.some(
        tx => tx.gigId === gig.id && tx.type === "escrow"
      );
      if (hasExistingEscrow) {
        return res.status(400).json({ message: "Payment already made for this gig" });
      }
      
      const platformFee = Math.floor(gig.price * (PLATFORM_FEE_PERCENT / 100));
      const freelancerAmount = gig.price - platformFee;
      
      await storage.createTransaction({
        userId: gig.assignedTo,
        gigId: gig.id,
        amount: freelancerAmount,
        type: "escrow",
        status: "pending",
        description: `Escrow for: ${gig.title}`,
      });
      
      await storage.createTransaction({
        userId: gig.authorId,
        gigId: gig.id,
        amount: platformFee,
        type: "platform_fee",
        status: "completed",
        description: `Platform fee (${PLATFORM_FEE_PERCENT}%)`,
      });
      
      res.json({ 
        message: "Payment processed",
        amount: gig.price,
        platformFee,
        freelancerAmount,
      });
    } catch (error) {
      console.error("Pay error:", error);
      res.status(500).json({ message: "Failed to process payment" });
    }
  });

  app.post("/api/gigs/:id/complete", requireAuth, async (req, res) => {
    try {
      const gig = await storage.getGig(req.params.id);
      if (!gig) {
        return res.status(404).json({ message: "Gig not found" });
      }
      
      if (gig.authorId !== req.session.userId) {
        return res.status(403).json({ message: "Only the gig owner can mark as complete" });
      }
      
      if (gig.status !== "in_progress") {
        return res.status(400).json({ message: "Gig must be in progress to complete" });
      }
      
      await storage.updateGig(gig.id, { status: "completed" });
      
      const transactions = await storage.getTransactions(gig.assignedTo!);
      const escrowTx = transactions.find(
        tx => tx.gigId === gig.id && tx.type === "escrow" && tx.status === "pending"
      );
      
      if (escrowTx) {
        await storage.updateTransactionStatus(escrowTx.id, "completed");
        await storage.createTransaction({
          userId: gig.assignedTo!,
          gigId: gig.id,
          amount: escrowTx.amount,
          type: "earning",
          status: "completed",
          description: `Payment for: ${gig.title}`,
        });
      }
      
      res.json({ message: "Gig marked as complete, payment released" });
    } catch (error) {
      console.error("Complete gig error:", error);
      res.status(500).json({ message: "Failed to complete gig" });
    }
  });

  app.post("/api/wallet/withdraw", requireAuth, async (req, res) => {
    try {
      const { amount } = req.body;
      if (!amount || amount <= 0) {
        return res.status(400).json({ message: "Invalid amount" });
      }
      
      const balance = await storage.getWalletBalance(req.session.userId!);
      if (amount > balance.cleared) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      
      const transaction = await storage.createTransaction({
        userId: req.session.userId!,
        amount,
        type: "withdrawal",
        status: "processing",
        description: "Withdrawal to bank account",
      });
      
      setTimeout(async () => {
        await storage.updateTransactionStatus(transaction.id, "completed");
      }, 3000);
      
      res.json({ message: "Withdrawal initiated", transaction });
    } catch (error) {
      console.error("Withdraw error:", error);
      res.status(500).json({ message: "Failed to process withdrawal" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getPlatformStats();
      res.json(stats);
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ message: "Failed to get stats" });
    }
  });

  return httpServer;
}
