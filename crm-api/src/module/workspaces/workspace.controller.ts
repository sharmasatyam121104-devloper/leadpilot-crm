import { Request, Response } from "express";
import { getMyWorkSpaceService, getWorkspaceByIdService, updateWorkSpaceService } from "./workspace.service";
import { UpdateWorkspaceInput } from "./workspace.interface";
import { AuthenticatedRequest } from "../auth/auth.interface";
import { BadRequestError, ForbiddenError, UnauthorizedError } from "../../utils/error";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";

export const getMyWorkSpaceController = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.params.id as string;
    if (!userId) {
        throw new BadRequestError("User id is required.");
    }
    const myWorkSpace = await getMyWorkSpaceService(userId);
    return ApiResponse(res, 200, "Workspace fetched successfully.", myWorkSpace);
});

export const getWorkspaceByIdController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
    if (!req.user) {
        throw new UnauthorizedError("Login karo pehle");
    }

    const workspaceId = req.params.id as string;
    if (!workspaceId) {
        throw new BadRequestError("Workspace id is required.");
    }

    if (String(req.user.workspaceId) !== String(workspaceId)) {
        throw new ForbiddenError("Tujhe iska access nahi hai");
    }

    const workspace = await getWorkspaceByIdService(workspaceId);
    return ApiResponse(res, 200, "Workspace fetched successfully.", workspace);
});

export const updateWorkSpaceController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields = ["name"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const { name } = req.body as UpdateWorkspaceInput;
    if (!name) {
        throw new BadRequestError("Workspace name is required.");
    }

    const userId = req.params.id as string;
    if (!userId) {
        throw new BadRequestError("User id is required.");
    }
    const workspace = await updateWorkSpaceService(name, userId);
    return ApiResponse(res, 200, "Workspace name updated successfully.", workspace);
});
