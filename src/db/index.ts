import { env } from "@/config/env";
import { relations } from "@/db/relations";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle({
	connection: {
		connectionString: env.DATABASE_URL,
	},
	logger: true,
	relations,
});
