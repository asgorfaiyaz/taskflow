// relations.ts

import { defineRelations } from "drizzle-orm";
import * as schema from "@/db/schema";

export const relations = defineRelations(schema, (r) => ({
	usersTable: {
		profile: r.one.profilesTable(),
		todos: r.many.todosTable(),
		sessions: r.many.sessionsTable(),
	},
	sessionsTable: {
		user: r.one.usersTable({
			from: r.sessionsTable.userId,
			to: r.usersTable.id,
			optional: false,
		}),
		refreshTokens: r.many.refreshTokensTable(),
	},
	refreshTokensTable: {
		session: r.one.sessionsTable({
			from: r.refreshTokensTable.sessionId,
			to: r.sessionsTable.id,
			optional: false,
		}),
	},
	profilesTable: {
		user: r.one.usersTable({
			from: r.profilesTable.userId,
			to: r.usersTable.id,
			optional: false,
		}),
	},
	todosTable: {
		user: r.one.usersTable({
			from: r.todosTable.userId,
			to: r.usersTable.id,
			optional: false,
		}),
		tags: r.many.tagsTable({
			from: r.todosTable.id.through(r.todoTagsTable.todoId),
			to: r.tagsTable.id.through(r.todoTagsTable.tagId),
		}),
	},
	tagsTable: {
		todos: r.many.todosTable(),
	},
}));
