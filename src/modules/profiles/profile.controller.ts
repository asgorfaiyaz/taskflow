import type { Request, Response } from "express";
import * as profileService from "@/modules/profiles/profile.service";
import { sendResponse } from "@/utils/send-response";

export const createProfile = async (req: Request, res: Response) => {
	const result = await profileService.createProfile(req.body);
	// if (!result.ok) {
	// 	sendResponse(res, {
	// 		statusCode: 409,
	// 		success: false,
	// 		message: result.error,
	// 	});
	// 	return;
	// }
	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "Profile created successfully",
		data: result.data,
	});
};
