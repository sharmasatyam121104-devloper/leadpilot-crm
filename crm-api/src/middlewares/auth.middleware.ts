import { Request, Response, NextFunction } from "express";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const allowedCookieFields = ["access_token", "refresh_token"];
    const cookieKeys = Object.keys((req as any).cookies || {});
    const extraCookieFields = cookieKeys.filter((key: string) => !allowedCookieFields.includes(key));
    if (extraCookieFields.length > 0) {
        return res.status(400).json({ message: "Extra fields not allowed: " + extraCookieFields.join(", ") });
    }
    next();
};
