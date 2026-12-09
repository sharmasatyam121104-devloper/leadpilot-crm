import { Request } from "express";
import { RoleName } from "../../constants/roles";

export interface AuthUserPayload {
    id: number;
    name: string;
    email: string;
    workspaceId: string | null;
    role: RoleName;
    workspaceRole: "owner" | "admin" | "member" | null;
}

export interface AuthenticatedRequest extends Request {
    user?: AuthUserPayload;
}

export interface accessTokenPayloadInterface {
    id: number;
    name: string;
    email: string;
    workspaceId: string | null;
    role: RoleName;
    fullname?: string;
    workspace_id?: string | null;
    userId?: number | string;
}

export interface LoginInputInterface {
    email: string;
    password: string;
}