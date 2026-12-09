import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/error";

export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    console.log(err.message);
    return res.status(err.statusCode).json({ message: err.message });
  }

  if (err instanceof Error) {
    console.log(err.message);
    return res.status(500).json({ message: "Something went wrong" });
  }

  console.log(err);
  return res.status(500).json({ message: "Something went wrong" });
};
