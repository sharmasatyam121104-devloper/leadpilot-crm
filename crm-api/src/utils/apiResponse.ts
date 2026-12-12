import { Response } from "express";

export const ApiResponse = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data: T | null = null,
  errors: unknown[] = []
) => {
  return res.status(statusCode).json({
    success: true,
    statusCode,
    message,
    data,
    errors,
  });
};
