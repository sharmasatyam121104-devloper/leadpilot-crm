import { Request, Response } from "express";
import { LoginInputInterface } from "./auth.interface";
import { loginService, setcookies } from "./auth.service";

export const loginController = async(req: Request, res: Response) => {
    try {
        const allowedFields = ["email", "password"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            return res.status(400).json({ message: "Extra fields not allowed: " + extraFields.join(", ") });
        }

        const body = req.body as LoginInputInterface;

        if(!body.email || !body.password){
            return res.status(400).json({message: `User email or password is required.`});
        }

        const {access_token, refresh_token}  = await loginService(body.email, body.password);
        const setcookiesInweb = setcookies(res, access_token, refresh_token);
        
        res.status(200).json({message: `User login successfully.`,});
    } 
    catch (error) {
        if(error instanceof Error){
            console.log(error.message);
            return res.status(500).json({message: `Erros comes during user creation please try sometime later.`});
        }    
    }
}
