import { Request, Response } from "express";
import { ROLE_LEVEL, RoleName } from "../../constants/roles";
import { AuthenticatedRequest } from "../auth/auth.interface";
import { canViewUser, canManageUser } from "../../utils/authorization";
import { createUser } from "./user.service";
import { UpdateUserInput, UpdateUserStatusInput } from "./user.interface";
import { ChangeUserStatusService, getAllUserOfWorkspaceService, getUserByIdService, updateUserDataService } from "./user.service";
import { BadRequestError, ForbiddenError, UnauthorizedError } from "../../utils/error";
import { asyncHandler } from "../../utils/asyncHandler";
import { ApiResponse } from "../../utils/apiResponse";
import { withTransaction } from "../../utils/transaction";

export const createUserController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
    const allowedFields = ["fullname", "email", "password", "mobile", "role", "workspace_id"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    if (!req.user) {
        throw new UnauthorizedError("Login karo pehle");
    }

    const myRole = req.user.role as RoleName;
    const myWorkspaceId = req.user.workspaceId;
    const myId = req.user.id;

    if (!myWorkspaceId) {
        throw new BadRequestError("Workspace context missing in token.");
    }

    const { fullname, email, password, role } = req.body as {
        fullname?: string;
        email?: string;
        password?: string;
        mobile?: string;
        role?: string;
    };

    if (!fullname || !email || !password) {
        throw new BadRequestError("fullname, email and password are required.");
    }

    const newUserRole = (role || "sales_executive") as RoleName;
    if (!(newUserRole in ROLE_LEVEL)) {
        throw new BadRequestError("Galat role hai");
    }

    const canCreate = canManageUser(
        { id: myId, workspaceId: myWorkspaceId, role: myRole },
        { id: -1, workspaceId: myWorkspaceId, role: newUserRole }
    );
    if (!canCreate) {
        throw new ForbiddenError("Tu sirf apne se neeche wale role ko bana sakta hai");
    }

    const user = await withTransaction(async (client) => {
        const created = await createUser(
            {
                workspace_id: myWorkspaceId,
                fullname,
                email,
                password,
                role: newUserRole,
                created_by: myId,
            },
            client
        );

        await client.query(
            `INSERT INTO workspace_members (workspace_id, user_id, role)
             VALUES ($1, $2, $3)
             ON CONFLICT (workspace_id, user_id) DO NOTHING`,
            [myWorkspaceId, created.id, newUserRole]
        );

        return created;
    });

    return ApiResponse(res, 201, "User created successfully.", user);
});

export const getAllUserOfWorkspaceController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields: string[] = [];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const workspaceId = req.params.id as string;
    if (!workspaceId) {
        throw new BadRequestError("Workspace id is required.");
    }

    const yourId = req.params.yourId as string;
    if (!yourId) {
        throw new BadRequestError("Your id is required.");
    }

    const page = Number(req.params.page) || 1;
    const limit = Number(req.params.limit) || 10;
    const offset = (page - 1) * limit;

    const users = await getAllUserOfWorkspaceService(workspaceId, yourId, page, limit, offset);
    return ApiResponse(res, 200, "All user of your workspace fetch successfully.", users);
});

export const getSingleUserOfWorkspaceController = asyncHandler<AuthenticatedRequest>(async (req: AuthenticatedRequest, res: Response) => {
    if (!req.user) {
        throw new UnauthorizedError("Login karo pehle");
    }

    const targetUserId = req.params.userId as string;
    if (!targetUserId) {
        throw new BadRequestError("User id is required.");
    }

    const targetUser = await getUserByIdService(targetUserId);
    const targetRole = (targetUser.workspace_role as RoleName | undefined) || (targetUser.role as RoleName);

    const allowed = canViewUser(
        { id: req.user.id, workspaceId: req.user.workspaceId, role: req.user.role },
        { id: targetUser.id, workspaceId: targetUser.workspace_id, role: targetRole as RoleName }
    );
    if (!allowed) {
        throw new ForbiddenError("Tujhe iska access nahi hai");
    }

    return ApiResponse(res, 200, "Single user of your workspace fetch successfully.", targetUser);
});

export const updateUserDataController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields = ["fullname", "mobile"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const body = req.body as UpdateUserInput;
    if (!body.fullname && !body.mobile) {
        throw new BadRequestError("User fullname or mobile is required.");
    }

    const userId = req.params.userId as string;
    if (!userId) {
        throw new BadRequestError("User id is required.");
    }

    const user = await updateUserDataService(body, userId);
    return ApiResponse(res, 200, "Your data updated successfully.", user);
});

export const ChangeUserStatusController = asyncHandler(async (req: Request, res: Response) => {
    const allowedFields = ["status"];
    const bodyKeys = Object.keys(req.body || {});
    const extraFields = bodyKeys.filter((key) => !allowedFields.includes(key));
    if (extraFields.length > 0) {
        throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
    }

    const body = req.body as UpdateUserStatusInput;
    const userId = req.params.userId as string;
    if (!userId) {
        throw new BadRequestError("User id is required.");
    }

    const status = body.status;
    if (!status) {
        throw new BadRequestError("User status is required.");
    }

    const user = await ChangeUserStatusService(status, userId);
    return ApiResponse(res, 200, "Your data updated successfully.", user);
});

