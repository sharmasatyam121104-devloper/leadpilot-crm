import { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { findByPhone, create } from "./customer.service";

export const findByPhoneController = asyncHandler(async (req: Request, res: Response) => {
  const phone = req.params.phone as string;
  const customer = await findByPhone(phone);
  return ApiResponse(res, 200, "Customer fetched successfully.", customer);
});

export const createCustomerController = asyncHandler(async (req: Request, res: Response) => {
  const customer = await create(req.body);
  return ApiResponse(res, 201, "Customer created successfully.", customer);
});
