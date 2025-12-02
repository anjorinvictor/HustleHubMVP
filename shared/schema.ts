import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("user_role", ["student", "external_client"]);
export const gigCategoryEnum = pgEnum("gig_category", ["design", "writing", "tech", "marketing", "tutoring", "other"]);
export const applicationStatusEnum = pgEnum("application_status", ["pending", "accepted", "rejected"]);
export const gigStatusEnum = pgEnum("gig_status", ["open", "in_progress", "completed", "cancelled"]);
export const transactionTypeEnum = pgEnum("transaction_type", ["earning", "withdrawal", "escrow", "platform_fee"]);
export const transactionStatusEnum = pgEnum("transaction_status", ["pending", "completed", "processing", "failed"]);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: userRoleEnum("role").notNull().default("student"),
  isVerified: boolean("is_verified").notNull().default(false),
  skills: text("skills").array().default(sql`'{}'::text[]`),
  bio: text("bio"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const gigs = pgTable("gigs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  category: gigCategoryEnum("category").notNull(),
  skills: text("skills").array().default(sql`'{}'::text[]`),
  status: gigStatusEnum("status").notNull().default("open"),
  authorId: varchar("author_id").notNull().references(() => users.id),
  assignedTo: varchar("assigned_to").references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  gigId: varchar("gig_id").notNull().references(() => gigs.id),
  applicantId: varchar("applicant_id").notNull().references(() => users.id),
  coverLetter: text("cover_letter"),
  status: applicationStatusEnum("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const walletTransactions = pgTable("wallet_transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  gigId: varchar("gig_id").references(() => gigs.id),
  amount: integer("amount").notNull(),
  type: transactionTypeEnum("type").notNull(),
  status: transactionStatusEnum("status").notNull().default("pending"),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  isVerified: true,
});

export const registerUserSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  role: z.enum(["student", "external_client"]),
}).refine((data) => {
  if (data.role === "student") {
    return data.email.endsWith("@unilag.edu.ng") || data.email.endsWith("@live.unilag.edu.ng");
  }
  return true;
}, {
  message: "Students must use a UNILAG email address",
  path: ["email"],
});

export const loginUserSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const insertGigSchema = createInsertSchema(gigs).omit({
  id: true,
  createdAt: true,
  status: true,
  authorId: true,
  assignedTo: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  createdAt: true,
  status: true,
  applicantId: true,
});

export const insertTransactionSchema = createInsertSchema(walletTransactions).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type UserRole = "student" | "external_client";

export type InsertGig = z.infer<typeof insertGigSchema>;
export type Gig = typeof gigs.$inferSelect;
export type GigCategory = "design" | "writing" | "tech" | "marketing" | "tutoring" | "other";
export type GigStatus = "open" | "in_progress" | "completed" | "cancelled";

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;
export type ApplicationStatus = "pending" | "accepted" | "rejected";

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type WalletTransaction = typeof walletTransactions.$inferSelect;
export type TransactionType = "earning" | "withdrawal" | "escrow" | "platform_fee";
export type TransactionStatus = "pending" | "completed" | "processing" | "failed";
