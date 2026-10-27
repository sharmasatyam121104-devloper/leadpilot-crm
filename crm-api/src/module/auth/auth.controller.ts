import { Request, Response, NextFunction } from "express";
import { LoginInputInterface } from "./auth.interface";
import { loginService, setcookies } from "./auth.service";
import { BadRequestError } from "../../utils/error";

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
        const setcookiesInweb = setcookies(res, access_token, refresh_token);
        
        res.status(200).json({message: `User login successfully.`});
    } 
    catch (error) {
        next(error);
    }
}
