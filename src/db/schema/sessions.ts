import { inet, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { usersTable } from "@/db/schema/users";

export const sessionsTable = pgTable("sessions", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ minValue: 100 }),
	userId: integer("user_id")
		.unique()
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),

	userAgent: text("user_agent"),

	ipAddress: inet("ip_address"),

	createdAt: timestamp("created_at", {
		withTimezone: true,
	})
		.defaultNow()
		.notNull(),

	expiresAt: timestamp("expires_at", {
		withTimezone: true,
	}).notNull(),

	revokedAt: timestamp("revoked_at", {
		withTimezone: true,
	}),
});

export type Session = typeof sessionsTable.$inferSelect;
export type NewSession = typeof sessionsTable.$inferInsert;
