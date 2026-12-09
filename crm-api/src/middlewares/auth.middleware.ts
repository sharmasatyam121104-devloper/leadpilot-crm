import { Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import pool from "../config/db.config";
import { UnauthorizedError } from "../utils/error";
import { AuthenticatedRequest, AuthUserPayload } from "../module/auth/auth.interface";
import { RoleName } from "../constants/roles";

type AccessTokenPayload = {
    id: number;
    name: string;
    email: string;
    workspaceId: string | null;
    role: RoleName;
};

export const authMiddleware = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const accessToken = req.cookies?.ATLP;
        if (!accessToken) {
            throw new UnauthorizedError("Please login first");
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new UnauthorizedError("Please login first");
        }

        let decoded: AccessTokenPayload;
        try {
            decoded = jwt.verify(accessToken, jwtSecret) as AccessTokenPayload;
        } catch {
            throw new UnauthorizedError("Please login first");
        }

        if (!decoded?.id || !decoded?.email) {
            throw new UnauthorizedError("Please login first");
        }

        let workspaceRole: AuthUserPayload["workspaceRole"] = null;
        if (decoded.workspaceId) {
            const member = await pool.query(
                `SELECT role FROM workspace_members WHERE workspace_id = $1 AND user_id = $2 LIMIT 1`,
                [decoded.workspaceId, decoded.id]
            );
            workspaceRole = (member.rows[0]?.role as AuthUserPayload["workspaceRole"]) || null;
        }

        req.user = {
            id: decoded.id,
            name: decoded.name,
            email: decoded.email,
            workspaceId: decoded.workspaceId ?? null,
            role: decoded.role,
            workspaceRole
        };

        next();
    } catch (error) {
        next(error);
    }
};
