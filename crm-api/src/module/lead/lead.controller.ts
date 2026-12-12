import { Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { BadRequestError, UnauthorizedError } from "../../utils/error";
import { AuthenticatedRequest } from "../auth/auth.interface";
import { assignLead, createLead } from "./lead.service";

export const createLeadController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    throw new UnauthorizedError("Login karo pehle");
  }

  const { name, phone, email, company, address, interest, budget, source, type, notes } = req.body as {
    name?: string;
    phone?: string;
    email?: string;
    company?: string;
    address?: string;
    interest?: string;
    budget?: string;
    source?: string;
    type?: string;
    notes?: string;
  };

  if (!name || !phone) {
    throw new BadRequestError("name and phone are required.");
  }

  const data = await createLead({
    name,
    phone,
    email,
    company,
    address,
    interest,
    budget,
    source,
    type,
    notes,
    created_by: req.user.id,
  });

  return ApiResponse(res, 201, "Lead created successfully.", data);
});

export const assignLeadController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    throw new UnauthorizedError("Login karo pehle");
  }

  const leadId = Number(req.params.id);
  if (!leadId || Number.isNaN(leadId)) {
    throw new BadRequestError("Valid lead id is required.");
  }

  const { assigned_to } = req.body as { assigned_to?: number | string };
  const assignedTo = Number(assigned_to);
  if (!assignedTo || Number.isNaN(assignedTo)) {
    throw new BadRequestError("assigned_to is required.");
  }

  const lead = await assignLead({
    leadId,
    assigned_to: assignedTo,
    assigned_by: req.user.id,
  });

  return ApiResponse(res, 200, "Lead assigned successfully.", lead);
});
