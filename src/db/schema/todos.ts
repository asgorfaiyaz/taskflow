import {
	boolean,
	index,
	integer,
	pgEnum,
	pgTable,
	text,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "@/db/schema/users";

export const priorityEnum = pgEnum("priority", ["low", "medium", "high"]);

export const todosTable = pgTable(
	"todos",
	{
		id: integer().primaryKey().generatedAlwaysAsIdentity({ minValue: 100 }),
		userId: integer("user_id")
			.notNull()
			.references(() => usersTable.id, { onDelete: "cascade" }),
		title: varchar().notNull(),
		description: text(),
		isDone: boolean("is_done").notNull().default(false),
		priority: priorityEnum("priority").notNull().default("medium"),
		dueDate: timestamp("due_date", { withTimezone: true }),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
	},
	(t) => [index("todos_user_id_idx").on(t.userId)],
);

export type NewTodo = typeof todosTable.$inferInsert;
export type Todo = typeof todosTable.$inferSelect;
export type TodoPriority = (typeof priorityEnum.enumValues)[number];
