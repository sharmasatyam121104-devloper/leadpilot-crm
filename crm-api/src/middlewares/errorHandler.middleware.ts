import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/error";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (res.headersSent) {
    return next(err);
  }

  const isAppError = err instanceof AppError;
  const statusCode = isAppError && err.statusCode ? err.statusCode : 500;
  const message = isAppError ? err.message : "Something went wrong";
  const errors = Array.isArray(err?.errors) ? err.errors : [];

  const response: any = {
    success: false,
    statusCode,
    message,
    errors,
    data: null,
  };

  if (process.env.NODE_ENV === "development") {
    response.stack = err?.stack;
  }

  console.error(err);
  return res.status(statusCode).json(response);
};
