import pool from "../../config/db.config";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { accessTokenPayloadInterface } from "./auth.interface";
import crypto from "crypto";
import { Response } from "express";
import { AppError, BadRequestError, UnauthorizedError, NotFoundError } from "../../utils/error";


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
        {fullname: accessTokenPayload.fullname, workspace_id: accessTokenPayload.workspace_id, userId: accessTokenPayload.userId, role: accessTokenPayload.role}, 
        JWT_SECRET as string, 
        options
    );

    return token;
};


export const setcookies = (res: Response, access_token: string, refresh_token: string)=>{
    const req: any = (res as any).req;
    if (req && req.cookies) {
        const allowedCookieFields = ["access_token", "refresh_token"];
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

export const loginService = async (email: string, password: string) => {
    const user = await pool.query("SELECT * FROM users WHERE email = $1;", [email]);
    if(!user.rows[0]) throw new UnauthorizedError('Credentials not found, please try again.');

    if(user.rows[0].status !== "Active") throw new UnauthorizedError('User account  not active, please contaact admin.');

    const isPasswordMatch = await bcrypt.compare(password, user.rows[0].password);
    if(!isPasswordMatch) throw new UnauthorizedError('Credentials not found, please try again.');

    const accessTokenPayload = {
        fullname: user.rows[0].fullname,
        workspace_id: user.rows[0].workspace_id,
        userId: user.rows[0].id,
        role: user.rows[0].role
    };

    const access_token = genrateAccessToken(accessTokenPayload);
    if(!access_token) throw new UnauthorizedError('Credentials not found, please try again.');

    const refresh_token = crypto.randomUUID();
    const refresh_token_expires_at = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const refresh_token_hash = crypto.createHash("sha256").update(refresh_token).digest("hex");

    await pool.query("UPDATE users SET refresh_token = $1, refresh_token_expires_at = $2, updated_at = NOW() WHERE id = $3;", [refresh_token_hash, refresh_token_expires_at, user.rows[0].id]);

    return {access_token, refresh_token};
};
