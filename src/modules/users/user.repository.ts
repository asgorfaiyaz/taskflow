import { eq } from "drizzle-orm";
import { db } from "@/db";
import { usersTable } from "@/db/schema/users";

export const getAllUsers = () => {
	return db.select().from(usersTable);
};

export const getUserById = async (id: number) => {
	const result = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, id));

	if (result.length === 0) {
		return null;
	}

	return result[0];
};
export const getUserByEmail = async (email: string) => {
	const result = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email));

	if (result.length === 0) {
		return null;
	}

	return result[0];
};

export const insertUser = async (
	CreateUserInput: typeof usersTable.$inferInsert,
) => {
	const [newUser] = await db
		.insert(usersTable)
		.values(CreateUserInput)
		.returning();

	if (!newUser) {
		throw new Error("Failed to create user");
	}

	return newUser;
};

export const updateUser = async (
	id: number,
	CreateUserInput: Partial<typeof usersTable.$inferInsert>,
) => {
	const [updatedUser] = await db
		.update(usersTable)
		.set(CreateUserInput)

		.where(eq(usersTable.id, id))
		.returning();

	if (!updatedUser) {
		throw new Error(`User with ID ${id} not found`);
	}

	return updatedUser;
};
export const deleteUser = async (id: number) => {
	const [deletedUser] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning();

	if (!deletedUser) {
		throw new Error("Failed to delete user");
	}

	return deletedUser;
};
