import { createInsertSchema } from "drizzle-orm/zod";
import { z } from "zod";
import { profilesTable } from "@/db/schema/profiles";

export const insertProfileSchema = createInsertSchema(profilesTable, {
	userId: (schema) => schema.positive(),
	bio: (schema) => schema.trim().max(500),
	avatarUrl: (schema) => schema.pipe(z.url()),
});

export const updateProfileSchema = insertProfileSchema
	.omit({ userId: true })
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		message: "At least one field must be provided to update",
	});

export type InsertProfileInput = z.infer<typeof insertProfileSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
