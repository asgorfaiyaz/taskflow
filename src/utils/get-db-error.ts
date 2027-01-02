// Extracts the original PostgreSQL error from Drizzle's wrapped query error.
// Drizzle stores the underlying database error in the Error.cause property.
export const getDbError = (error: unknown) => {
	if (!(error instanceof Error)) return null;

	const cause = error.cause;

	if (typeof cause !== "object" || cause === null || !("code" in cause)) {
		return null;
	}

	return cause;
};
