import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./config/db.config";


import express from "express";
export const app = express();


import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
app.use(
    cors({
    origin: [
        process.env.CLIENT_URL || "http://localhost:5173",
        "http://localhost:3000",
    ],
    credentials: true,
    })
);

app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

import WorkSpaceRouter from "./module/workspaces/workspace.routes";
import UserRouter from "./module/user/user.routes";
import AuthRouter from "./module/auth/auth.routes";
import CustomerRouter from "./module/customer/customer.routes";
import LeadRouter from "./module/lead/lead.routes";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { ApiResponse } from "./utils/apiResponse";



app.use("/workspaces", WorkSpaceRouter);
app.use('/user', UserRouter);
app.use('/auth', AuthRouter);
app.use('/api/customers', CustomerRouter);
app.use('/api/leads', LeadRouter);

app.get("/", (_req, res) => {
  return ApiResponse(res, 200, "crm-api is running successfully", null);
});

app.use(errorHandler);

const PORT = process.env.PORT || 8080;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`???? Server running on http://localhost:${PORT}`);
    });
  } catch (error: any) {
    console.error('??? Server Start Failed:', error.message);
    process.exit(1);
  }
};
startServer();
