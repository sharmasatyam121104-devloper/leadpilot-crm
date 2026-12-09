import pool from "../../config/db.config";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { accessTokenPayloadInterface } from "./auth.interface";
import crypto from "crypto";
import { Response } from "express";
import { AppError, BadRequestError, UnauthorizedError, NotFoundError } from "../../utils/error";
import { createUser } from "../user/user.service";
import { createWorkspace } from "../workspaces/workspace.service";
import { RoleName } from "../../constants/roles";


const genrateAccessToken = (accessTokenPayload: accessTokenPayloadInterface) => {
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
        throw new BadRequestError("JWT_SECRET not found in .env, please try again.");
    }

    const expiresIn = process.env.JWT_EXPIRE_TIME || "7d";
    const options: SignOptions = {
        expiresIn: expiresIn as any
    };

    const token = jwt.sign(
        {
            id: accessTokenPayload.id,
            name: accessTokenPayload.name,
            email: accessTokenPayload.email,
            workspaceId: accessTokenPayload.workspaceId,
            role: accessTokenPayload.role
        },
        JWT_SECRET as string,
        options
    );

    return token;
};


export const setcookies = (res: Response, access_token: string, refresh_token: string)=>{
    const req: any = (res as any).req;
    if (req && req.cookies) {
        const allowedCookieFields = ["ATLP", "RTLP"];
        const cookieKeys = Object.keys(req.cookies);
        const extraCookieFields = cookieKeys.filter((key: string) => !allowedCookieFields.includes(key));
        if (extraCookieFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraCookieFields.join(", "));
        }
    }

    const isProduction = process.env.NODE_ENV === "production";
    const commonOptions = {
        httpOnly: true,
        secure: isProduction,
        sameSite: (isProduction ? "none" : "lax") as "none" | "lax" | "strict",
        path: "/",
    };

    res.cookie("ATLP", access_token, {
        ...commonOptions,
        maxAge: 2 * 60 * 60 * 1000,
    });

    res.cookie("RTLP", refresh_token, {
        ...commonOptions,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return 1;
}

export interface SignupWithWorkspaceInput {
    name: string;
    email: string;
    password: string;
    workspaceName: string;
}

export const clearAuthCookies = (res: Response) => {
    const isProduction = process.env.NODE_ENV === "production";
    const commonOptions = {
        httpOnly: true,
        secure: isProduction,
        sameSite: (isProduction ? "none" : "lax") as "none" | "lax" | "strict",
        path: "/",
    };

    res.clearCookie("ATLP", commonOptions);
    res.clearCookie("RTLP", commonOptions);
};

export const logoutService = async (userId?: number) => {
    if (!userId) return;
    await pool.query(
        "UPDATE users SET refresh_token = NULL, refresh_token_expires_at = NULL, updated_at = NOW() WHERE id = $1;",
        [userId]
    );
};

export const signupWithWorkspaceService = async (data: SignupWithWorkspaceInput, client: any) => {
    const existingUser = await client.query(
        `SELECT id FROM users WHERE email = $1`,
        [data.email]
    );
    if (existingUser.rows[0]) {
        throw new BadRequestError("User already exists with this email.");
    }

    const user = await createUser(
        {
            fullname: data.name,
            email: data.email,
            password: data.password,
            role: "owner",
            workspace_id: null
        },
        client
    );

    const workspace = await createWorkspace(
        { name: data.workspaceName, owner_id: user.id },
        client
    );

    await client.query(
        `UPDATE users
         SET workspace_id = $1,
             updated_at = NOW()
         WHERE id = $2`,
        [workspace.id, user.id]
    );

    const membership = await client.query(
        `INSERT INTO workspace_members (workspace_id, user_id, role)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [workspace.id, user.id, "owner"]
    );

    if (!membership.rows[0]) {
        throw new BadRequestError("Workspace membership not created, please try again.");
    }

    const accessTokenPayload = {
        id: user.id,
        name: user.fullname,
        email: user.email,
        workspaceId: workspace.id,
        role: "owner" as RoleName
    };

    const access_token = genrateAccessToken(accessTokenPayload);
    if (!access_token) throw new UnauthorizedError("Credentials not found, please try again.");

    const refresh_token = crypto.randomUUID();
    const refresh_token_expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const refresh_token_hash = crypto.createHash("sha256").update(refresh_token).digest("hex");

    await client.query(
        "UPDATE users SET refresh_token = $1, refresh_token_expires_at = $2, updated_at = NOW() WHERE id = $3;",
        [refresh_token_hash, refresh_token_expires_at, user.id]
    );

    return {
        user: { ...user, workspace_id: workspace.id },
        workspace,
        membership: membership.rows[0],
        access_token,
        refresh_token
    };
};

export const loginService = async (email: string, password: string) => {
    const user = await pool.query("SELECT * FROM users WHERE email = $1;", [email]);
    if(!user.rows[0]) throw new UnauthorizedError('Credentials not found, please try again.');

    if(user.rows[0].status !== "Active") throw new UnauthorizedError('User account  not active, please contaact admin.');

    if(!user.rows[0].workspace_id) throw new NotFoundError("Workspace not found");

    const isPasswordMatch = await bcrypt.compare(password, user.rows[0].password);
    if(!isPasswordMatch) throw new UnauthorizedError('Credentials not found, please try again.');

    const memberRoleResult = user.rows[0].workspace_id
        ? await pool.query(
            `SELECT role FROM workspace_members WHERE workspace_id = $1 AND user_id = $2 LIMIT 1`,
            [user.rows[0].workspace_id, user.rows[0].id]
        )
        : { rows: [] };
    const workspaceRole = memberRoleResult.rows[0]?.role as "owner" | "admin" | "member" | undefined;
    const roleMap: Record<string, RoleName> = {
        owner: "owner",
        admin: "admin",
        member: "sales_executive",
        Admin: "admin",
        "Sales Executive": "sales_executive"
    };
    const role = roleMap[workspaceRole || ""] || roleMap[user.rows[0].role] || "sales_executive";

    const accessTokenPayload = {
        id: user.rows[0].id,
        name: user.rows[0].fullname,
        email: user.rows[0].email,
        workspaceId: user.rows[0].workspace_id,
        role
    };

    const access_token = genrateAccessToken(accessTokenPayload);
    if(!access_token) throw new UnauthorizedError('Credentials not found, please try again.');

    const refresh_token = crypto.randomUUID();
    const refresh_token_expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const refresh_token_hash = crypto.createHash("sha256").update(refresh_token).digest("hex");

    await pool.query("UPDATE users SET refresh_token = $1, refresh_token_expires_at = $2, updated_at = NOW() WHERE id = $3;", [refresh_token_hash, refresh_token_expires_at, user.rows[0].id]);

    return {access_token, refresh_token};
};
