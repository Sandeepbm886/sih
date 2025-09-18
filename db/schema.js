import { pgTable, serial, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
export const alumniBatches = pgTable("alumni_batches", {
    id: serial("id").primaryKey(),
    batchName: varchar("batch_name", { length: 50 }).notNull(),
    startYear: varchar("start_year", { length: 4 }).notNull(),
    endYear: varchar("end_year", { length: 4 }).notNull(),
    department: varchar("department", { length: 100 }),
    totalStudents: varchar("total_students", { length: 10 }),
    notes: text("notes"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const students = pgTable("students", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 100 }).notNull(),
    email: varchar("email", { length: 100 }).notNull().unique(),
    mobile: varchar("mobile", { length: 10 }).notNull().unique(),
    department: varchar("department", { length: 100 }),
    usn: varchar("usn"),
    approvedByAdmin: boolean("approved_by_admin").default(false).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
})
export const admins = pgTable("admins", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 100 }).notNull().unique(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
})