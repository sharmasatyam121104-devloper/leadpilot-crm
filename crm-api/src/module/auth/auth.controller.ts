import { Request, Response, NextFunction } from "express";
import pool from "../../config/db.config";
import { AuthenticatedRequest, LoginInputInterface } from "./auth.interface";
import { clearAuthCookies, loginService, logoutService, setcookies, signupWithWorkspaceService } from "./auth.service";
import { BadRequestError } from "../../utils/error";

export const signupWithWorkspaceController = async (req: Request, res: Response, next: NextFunction) => {
    try {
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

        const client = await pool.connect();
        try {
            await client.query("BEGIN");
            const data = await signupWithWorkspaceService({ name, email, password, workspaceName }, client);
            await client.query("COMMIT");

            setcookies(res, data.access_token, data.refresh_token);

            res.status(201).json({
                message: "Workspace and owner user created successfully.",
                data: {
                    user: data.user,
                    workspace: data.workspace,
                    membership: data.membership
                }
            });
        } catch (err) {
            await client.query("ROLLBACK");
            throw err;
        } finally {
            client.release();
        }
    } catch (error) {
        next(error);
    }
};

export const loginController = async(req: Request, res: Response, next: NextFunction) => {
    try {
        const allowedFields = ["email", "password"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const body = req.body as LoginInputInterface;

        if(!body.email || !body.password){
            throw new BadRequestError("User email or password is required.");
        }

        const {access_token, refresh_token}  = await loginService(body.email, body.password);
        setcookies(res, access_token, refresh_token);
        
        res.status(200).json({message: `User login successfully.`});
    } 
    catch (error) {
        next(error);
    }
}

export const logoutController = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        await logoutService(req.user?.id);
        clearAuthCookies(res);
        res.status(200).json({ message: "User logout successfully." });
    } catch (error) {
        next(error);
    }
}

export const meController = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        res.status(200).json({ message: "User fetched successfully.", data: req.user ?? null });
    } catch (error) {
        next(error);
    }
}


