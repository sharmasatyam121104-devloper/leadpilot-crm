import { Request, Response } from "express";
import pool from "../../config/db.config";
import { AuthenticatedRequest, LoginInputInterface } from "./auth.interface";
import { clearAuthCookies, loginService, logoutService, setcookies, signupWithWorkspaceService } from "./auth.service";
import { BadRequestError } from "../../utils/error";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { withTransaction } from "../../utils/transaction";

export const signupWithWorkspaceController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields = ["name", "email", "password", "workspaceName"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const { name, email, password, workspaceName } = req.body as {
        name?: string;
        email?: string;
        password?: string;
        workspaceName?: string;
    };

    if (!name || !email || !password || !workspaceName) {
        throw new BadRequestError("name, email, password and workspaceName are required.");
    }

    const data = await withTransaction((client) =>
        signupWithWorkspaceService({ name, email, password, workspaceName }, client)
    );

    setcookies(res, data.access_token, data.refresh_token);

    return ApiResponse(res, 201, "Workspace and owner user created successfully.", {
        user: data.user,
        workspace: data.workspace,
        membership: data.membership,
    });
});

export const loginController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields = ["email", "password"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const body = req.body as LoginInputInterface;

    if (!body.email || !body.password) {
        throw new BadRequestError("User email or password is required.");
    }

    const { access_token, refresh_token } = await loginService(body.email, body.password);
    setcookies(res, access_token, refresh_token);

    return ApiResponse(res, 200, "User login successfully.", null);
});

export const logoutController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
    await logoutService(req.user?.id);
    clearAuthCookies(res);
    return ApiResponse(res, 200, "User logout successfully.", null);
});

export const meController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
    return ApiResponse(res, 200, "User fetched successfully.", req.user ?? null);
});

