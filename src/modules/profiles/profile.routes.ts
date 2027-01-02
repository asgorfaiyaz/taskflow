import { Router } from "express";
import { validateRequest } from "@/middlewares/validate-request";
import * as profileController from "@/modules/profiles/profile.controller";
import * as profileValidation from "@/modules/profiles/profile.validation";

export const profileRoutes = Router();

profileRoutes.post(
	"/",
	validateRequest(profileValidation.insertProfileSchema),
	profileController.createProfile,
);
