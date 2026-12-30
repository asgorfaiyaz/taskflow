import { Router } from "express";
import { validateRequest } from "@/middlewares/validate-request";
import * as userController from "@/modules/users/user.controller";
import {
	createUserSchema,
	updateUserSchema,
} from "@/modules/users/user.validation";

export const userRoutes = Router();

userRoutes.get("/", userController.getAllUsers);
userRoutes.post(
	"/",
	validateRequest(createUserSchema),
	userController.createUser,
);
userRoutes.get("/:id", userController.getUserById);
userRoutes.patch(
	"/:id",
	validateRequest(updateUserSchema),
	userController.updateUser,
);
userRoutes.delete("/:id", userController.deleteUser);
