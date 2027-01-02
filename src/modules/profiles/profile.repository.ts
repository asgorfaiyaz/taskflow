import { db } from "@/db";
import { type NewProfile, profilesTable } from "@/db/schema/profiles";

export const insertProfile = async (data: NewProfile) => {
	const [newProfile] = await db.insert(profilesTable).values(data).returning();

	if (!newProfile) {
		throw new Error("Failed to create Profile");
	}

	return newProfile;
};
