import { ConflictError } from "@/errors/conflict-error";
import * as profileRepository from "@/modules/profiles/profile.repository";
import type * as profileValidation from "@/modules/profiles/profile.validation";
import { getDbError } from "@/utils/get-db-error";

export const createProfile = async (
	payload: profileValidation.InsertProfileInput,
) => {
	try {
		const profile = await profileRepository.insertProfile(payload);

		return { ok: true as const, data: profile };
	} catch (error) {
		const dbError = getDbError(error);
		if (dbError) {
			if (dbError.code === "23505") {
				throw new ConflictError("A profile already exists for this user.");
			}
			if (dbError?.code === "23503") {
				throw new ConflictError(
					"The user ID provided does not belong to an existing user.",
				);
			}
		}

		throw error;
	}
};
