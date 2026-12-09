import { Request, Response, NextFunction } from "express";
import pool from "../../config/db.config";
import { ROLE_LEVEL, RoleName } from "../../constants/roles";
import { AuthenticatedRequest } from "../auth/auth.interface";
import { canViewUser, canManageUser } from "../../utils/authorization";
import { createUser } from "./user.service";
import { UpdateUserInput, UpdateUserStatusInput } from "./user.interface";
import { ChangeUserStatusService, getAllUserOfWorkspaceService, getSingleUserOfWorkspaceService, getUserByIdService, updateUserDataService } from "./user.service";
import { BadRequestError, ForbiddenError, UnauthorizedError } from "../../utils/error";

export const createUserController = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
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
        // req.user.email available for audit/logging; not needed in DB insert here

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

        const roleDbMap: Record<RoleName, "Admin" | "Sales Executive"> = {
            owner: "Admin",
            admin: "Admin",
            sales_manager: "Sales Executive",
            team_lead: "Sales Executive",
            sales_executive: "Sales Executive",
            support: "Sales Executive"
        };

        const client = await pool.connect();
        try {
            await client.query("BEGIN");

            const user = await createUser(
                {
                    workspace_id: myWorkspaceId,
                    fullname,
                    email,
                    password,
                    role: roleDbMap[newUserRole],
                    created_by: myId
                },
                client
            );

            await client.query(
                `INSERT INTO workspace_members (workspace_id, user_id, role)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (workspace_id, user_id) DO NOTHING`,
                [myWorkspaceId, user.id, newUserRole === "owner" || newUserRole === "admin" ? newUserRole : "member"]
            );

            await client.query("COMMIT");

            res.status(201).json({ message: "User created successfully.", data: user });
        } catch (err) {
            await client.query("ROLLBACK");
            throw err;
        } finally {
            client.release();
        }
    } catch (error) {
        next(error);
    }
}

export const getAllUserOfWorkspaceController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields: string[] = [];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const workspaceId = req.params.id as string;
        if(!workspaceId){
            throw new BadRequestError("Workspace id is required.");
        }

        const yourId = req.params.yourId as string;
        if(!yourId){
            throw new BadRequestError("Your id is required.");
        }

        const page = Number(req.params.page) || 1 as number;
        const limit = Number(req.params.limit) || 10 as number;
        const offset = (page - 1) * limit;

        if(!page){
            throw new BadRequestError("Page is required.");
        }

        const users  = await getAllUserOfWorkspaceService(workspaceId, yourId, page, limit, offset);
        res.status(200).json({message: `All user of your workspace fetch successfully.`, data: users});
    } 
    catch (error) {
       next(error);
    }
}
export const getSingleUserOfWorkspaceController = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        if (!req.user) {
            throw new UnauthorizedError("Login karo pehle");
        }

        const targetUserId = req.params.userId as string;
        if (!targetUserId) {
            throw new BadRequestError("User id is required.");
        }

        const targetUser = await getUserByIdService(targetUserId);
        const targetRole = (targetUser.workspace_role === "owner" || targetUser.workspace_role === "admin")
            ? targetUser.workspace_role
            : (targetUser.role === "owner" ? "owner" : targetUser.role === "Admin" ? "admin" : "sales_executive");

        const allowed = canViewUser(
            { id: req.user.id, workspaceId: req.user.workspaceId, role: req.user.role },
            { id: targetUser.id, workspaceId: targetUser.workspace_id, role: targetRole as RoleName }
        );
        if (!allowed) {
            throw new ForbiddenError("Tujhe iska access nahi hai");
        }

        res.status(200).json({ message: `Single user of your workspace fetch successfully.`, data: targetUser });
    } catch (error) {
        next(error);
    }
}

export const updateUserDataController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields = ["fullname", "mobile"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const body = req.body as UpdateUserInput;
        if(!body.fullname && !body.mobile){
            throw new BadRequestError("User fullname or mobile is required.");
        }

        const userId = req.params.userId as string;
        if(!userId){
            throw new BadRequestError("User id is required.");
        }

        const user  = await updateUserDataService(body, userId);
        res.status(200).json({message: `Your data updated successfully.`, data: user});

    } 
    catch (error) {
       next(error);
    }
}

export const ChangeUserStatusController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields = ["status"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const body = req.body as UpdateUserStatusInput;

        const userId = req.params.userId as string;
        if(!userId){
            throw new BadRequestError("User id is required.");
        }

        const status = body.status;
        if(!status){
            throw new BadRequestError("User status is required.");
        }

        const user  = await ChangeUserStatusService(status, userId);
        res.status(200).json({message: `Your data updated successfully.`, data: user});
    } 
    catch (error) {
       next(error);
    }
}
