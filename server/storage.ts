import { eq, desc, and, sql, or, ilike } from "drizzle-orm";
import { db } from "./db";
import { 
  users, gigs, applications, walletTransactions,
  type User, type InsertUser, 
  type Gig, type InsertGig,
  type Application, type InsertApplication,
  type WalletTransaction, type InsertTransaction,
  type ApplicationStatus, type GigStatus
} from "@shared/schema";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined>;
  
  getGig(id: string): Promise<Gig | undefined>;
  getGigs(filters?: { category?: string; search?: string; authorId?: string }): Promise<Gig[]>;
  getGigsMatchingSkills(userSkills: string[]): Promise<Gig[]>;
  createGig(gig: InsertGig & { authorId: string }): Promise<Gig>;
  updateGig(id: string, data: Partial<Gig>): Promise<Gig | undefined>;
  
  getApplication(id: string): Promise<Application | undefined>;
  getApplicationsByGig(gigId: string): Promise<Application[]>;
  getApplicationsByApplicant(applicantId: string): Promise<Application[]>;
  createApplication(application: InsertApplication & { applicantId: string }): Promise<Application>;
  updateApplicationStatus(id: string, status: ApplicationStatus): Promise<Application | undefined>;
  
  getWalletBalance(userId: string): Promise<{ pending: number; cleared: number; withdrawn: number }>;
  getTransactions(userId: string): Promise<WalletTransaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<WalletTransaction>;
  updateTransactionStatus(id: string, status: WalletTransaction["status"]): Promise<WalletTransaction | undefined>;
  
  getPlatformStats(): Promise<{ totalUsers: number; totalGigs: number; totalEarnings: number; activeGigs: number }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const isUnilagEmail = insertUser.email.endsWith("@unilag.edu.ng") || insertUser.email.endsWith("@live.unilag.edu.ng");
    const isVerified = isUnilagEmail && insertUser.role === "student";
    
    const [user] = await db.insert(users).values({
      ...insertUser,
      email: insertUser.email.toLowerCase(),
      isVerified,
    }).returning();
    return user;
  }

  async updateUser(id: string, data: Partial<InsertUser>): Promise<User | undefined> {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
  }

  async getGig(id: string): Promise<Gig | undefined> {
    const [gig] = await db.select().from(gigs).where(eq(gigs.id, id));
    return gig;
  }

  async getGigs(filters?: { category?: string; search?: string; authorId?: string }): Promise<Gig[]> {
    let query = db.select().from(gigs).orderBy(desc(gigs.createdAt));
    
    if (filters?.category) {
      query = query.where(eq(gigs.category, filters.category as Gig["category"])) as typeof query;
    }
    if (filters?.authorId) {
      query = query.where(eq(gigs.authorId, filters.authorId)) as typeof query;
    }
    if (filters?.search) {
      query = query.where(
        or(
          ilike(gigs.title, `%${filters.search}%`),
          ilike(gigs.description, `%${filters.search}%`)
        )
      ) as typeof query;
    }
    
    return query;
  }

  async getGigsMatchingSkills(userSkills: string[]): Promise<Gig[]> {
    if (!userSkills || userSkills.length === 0) {
      return this.getGigs();
    }
    
    const allGigs = await db.select().from(gigs).where(eq(gigs.status, "open")).orderBy(desc(gigs.createdAt));
    
    return allGigs.sort((a, b) => {
      const aMatches = (a.skills || []).filter(skill => 
        userSkills.some(us => us.toLowerCase() === skill.toLowerCase())
      ).length;
      const bMatches = (b.skills || []).filter(skill => 
        userSkills.some(us => us.toLowerCase() === skill.toLowerCase())
      ).length;
      return bMatches - aMatches;
    });
  }

  async createGig(gig: InsertGig & { authorId: string }): Promise<Gig> {
    const [newGig] = await db.insert(gigs).values(gig).returning();
    return newGig;
  }

  async updateGig(id: string, data: Partial<Gig>): Promise<Gig | undefined> {
    const [gig] = await db.update(gigs).set(data).where(eq(gigs.id, id)).returning();
    return gig;
  }

  async getApplication(id: string): Promise<Application | undefined> {
    const [application] = await db.select().from(applications).where(eq(applications.id, id));
    return application;
  }

  async getApplicationsByGig(gigId: string): Promise<Application[]> {
    return db.select().from(applications).where(eq(applications.gigId, gigId)).orderBy(desc(applications.createdAt));
  }

  async getApplicationsByApplicant(applicantId: string): Promise<Application[]> {
    return db.select().from(applications).where(eq(applications.applicantId, applicantId)).orderBy(desc(applications.createdAt));
  }

  async createApplication(application: InsertApplication & { applicantId: string }): Promise<Application> {
    const [newApp] = await db.insert(applications).values(application).returning();
    return newApp;
  }

  async updateApplicationStatus(id: string, status: ApplicationStatus): Promise<Application | undefined> {
    const [app] = await db.update(applications).set({ status }).where(eq(applications.id, id)).returning();
    return app;
  }

  async getWalletBalance(userId: string): Promise<{ pending: number; cleared: number; withdrawn: number }> {
    const transactions = await db.select().from(walletTransactions).where(eq(walletTransactions.userId, userId));
    
    let pending = 0;
    let cleared = 0;
    let withdrawn = 0;
    
    for (const tx of transactions) {
      if (tx.type === "escrow" && tx.status === "pending") {
        pending += tx.amount;
      } else if (tx.type === "earning" && tx.status === "completed") {
        cleared += tx.amount;
      } else if (tx.type === "withdrawal" && tx.status === "completed") {
        withdrawn += tx.amount;
        cleared -= tx.amount;
      }
    }
    
    return { pending: Math.max(0, pending), cleared: Math.max(0, cleared), withdrawn: Math.max(0, withdrawn) };
  }

  async getTransactions(userId: string): Promise<WalletTransaction[]> {
    return db.select().from(walletTransactions).where(eq(walletTransactions.userId, userId)).orderBy(desc(walletTransactions.createdAt));
  }

  async createTransaction(transaction: InsertTransaction): Promise<WalletTransaction> {
    const [tx] = await db.insert(walletTransactions).values(transaction).returning();
    return tx;
  }

  async updateTransactionStatus(id: string, status: WalletTransaction["status"]): Promise<WalletTransaction | undefined> {
    const [tx] = await db.update(walletTransactions).set({ status }).where(eq(walletTransactions.id, id)).returning();
    return tx;
  }

  async getPlatformStats(): Promise<{ totalUsers: number; totalGigs: number; totalEarnings: number; activeGigs: number }> {
    const [userCount] = await db.select({ count: sql<number>`count(*)` }).from(users);
    const [gigCount] = await db.select({ count: sql<number>`count(*)` }).from(gigs);
    const [activeCount] = await db.select({ count: sql<number>`count(*)` }).from(gigs).where(eq(gigs.status, "open"));
    const [earningsResult] = await db.select({ 
      total: sql<number>`COALESCE(SUM(amount), 0)` 
    }).from(walletTransactions).where(
      and(
        eq(walletTransactions.type, "earning"),
        eq(walletTransactions.status, "completed")
      )
    );
    
    return {
      totalUsers: Number(userCount?.count) || 0,
      totalGigs: Number(gigCount?.count) || 0,
      totalEarnings: Number(earningsResult?.total) || 0,
      activeGigs: Number(activeCount?.count) || 0,
    };
  }
}

export const storage = new DatabaseStorage();
