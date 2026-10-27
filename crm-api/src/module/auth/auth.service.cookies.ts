import { Response } from "express";
import { accessTokenPayloadInterface } from "./auth.interface";
import crypto from "crypto";

export const genrateAccessToken = (accessTokenPayload: accessTokenPayloadInterface) => {
    const JWT_SECRET = process.env.JWT_SECRET;
    if (!JWT_SECRET) {
        throw new Error("JWT_SECRET not found in .env, please try again.");
    }

    const expiresIn = process.env.JWT_EXPIRE_TIME || "7d";
    const options: any = {
        expiresIn: expiresIn
    };

    const token = jwt.sign(
        {fullname: accessTokenPayload.fullname, workspace_id: accessTokenPayload.workspace_id, userId: accessTokenPayload.userId, role: accessTokenPayload.role}, 
        JWT_SECRET as string, 
        options
    );

    return token;
};

import jwt from "jsonwebtoken";

const genrateAccessToken2 = genrateAccessToken;

export const setcookies = (res: Response,access_token: string, refresh_token: string)=>{
    const allowedCookieFields = ["access_token", "refresh_token"];
    const cookieKeys = Object.keys((res as any).req?.cookies || {});
    const extraCookieFields = cookieKeys.filter((key: string) => !allowedCookieFields.includes(key));
    if (extraCookieFields.length > 0) {
        // do not block, just ignore extra as per instruction style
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
