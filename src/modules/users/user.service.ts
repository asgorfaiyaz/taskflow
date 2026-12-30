import * as userRepository from "@/modules/users/user.repository";
import type {
	CreateUserInputType,
	UpdateUserInputType,
} from "@/modules/users/user.validation";

export const getAllUsers = () => {
	return userRepository.getAllUsers();
};

export const getUserById = async (id: number) => {
	const user = await userRepository.getUserById(id);
	if (!user) {
		return {
			ok: false as const,
			error: "User doesn't exist",
		};
	}

	return {
		ok: true as const,
		data: user,
	};
};

export const createUser = async (payload: CreateUserInputType) => {
	const existingUser = await userRepository.getUserByEmail(payload.email);
	if (existingUser) {
		return {
			ok: false as const,
			error: "Email already in use",
		};
	}
	const user = await userRepository.insertUser(payload);
	return { ok: true as const, data: user };
};

export const updateUser = async (id: number, payload: UpdateUserInputType) => {
	// 1. Check whether user exists
	const existingUser = await userRepository.getUserById(id);

	if (!existingUser) {
		return {
			ok: false as const,
			reason: "USER_NOT_FOUND" as const,
			error: "User doesn't exist",
		};
	}

	// 3. handling a race conditon
	if (payload.email !== undefined) {
		const emailOwner = await userRepository.getUserByEmail(payload.email);

		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "EMAIL_TAKEN" as const,
				error: "Email already in use",
			};
		}
	}

	// 4. Update user
	const updatedUser = await userRepository.updateUser(id, payload);

	return {
		ok: true as const,
		data: updatedUser,
	};
};

export const deleteUser = async (id: number) => {
	const existingUser = await userRepository.getUserById(id);
	if (!existingUser) {
		return {
			ok: false as const,
			error: "User doesn't exist",
		};
	}

	const deletedUser = await userRepository.deleteUser(id);
	return { ok: true as const, data: deletedUser };
};
