import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";
import { globalErrorHandler } from "@/errors/global-error-handler";
import { userRoutes } from "@/modules/users/user.routes";
import { sendResponse } from "@/utils/send-response";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	});
});
app.use("/api/users", userRoutes);

// 404 Not Found Handler
app.use((req: Request, res: Response) => {
	sendResponse(res, {
		statusCode: 404,
		success: false,
		message: `Cannot ${req.method} ${req.originalUrl}`,
	});
});

// global error handler
app.use(globalErrorHandler);
