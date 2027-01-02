import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

import { sessionsTable } from "@/db/schema/sessions.js";

export const refreshTokensTable = pgTable("refresh_tokens", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ minValue: 100 }),
	sessionId: integer("session_id")
		.unique()
		.notNull()
		.references(() => sessionsTable.id, { onDelete: "cascade" }),

	tokenHash: varchar("token_hash", {
		length: 64,
	})
		.notNull()
		.unique(),

	createdAt: timestamp("created_at", {
		withTimezone: true,
	})
		.defaultNow()
		.notNull(),

	expiresAt: timestamp("expires_at", {
		withTimezone: true,
	}).notNull(),

	usedAt: timestamp("used_at", {
		withTimezone: true,
	}),

	revokedAt: timestamp("revoked_at", {
		withTimezone: true,
	}),
});

export type RefreshToken = typeof refreshTokensTable.$inferSelect;
export type NewRefreshToken = typeof refreshTokensTable.$inferInsert;
