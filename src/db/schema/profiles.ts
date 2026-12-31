import {
	integer,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "@/db/schema/users";

export const profilesTable = pgTable("profiles", {
	id: integer().primaryKey().generatedAlwaysAsIdentity({ minValue: 100 }),
	userId: integer("user_id")
		.unique()
		.notNull()
		.references(() => usersTable.id, { onDelete: "cascade" }),
	bio: text(),
	avatarUrl: varchar("avatar_url"),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
});

export type NewProfile = typeof profilesTable.$inferInsert;
export type Profile = typeof profilesTable.$inferSelect;
