import { date, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const appointments = pgTable("appointments", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 80 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  service: varchar("service", { length: 64 }).notNull(),
  preferredDate: date("preferred_date", { mode: "string" }).notNull(),
  preferredTime: varchar("preferred_time", { length: 5 }).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
