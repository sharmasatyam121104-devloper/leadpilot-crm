import { Request, Response, NextFunction } from "express";
import { CreateUserInput, UpdateUserInput, UpdateUserStatusInput } from "./user.interface";
import { ChangeUserStatusService, createUserService, getAllUserOfWorkspaceService, getSingleUserOfWorkspaceService, updateUserDataService } from "./user.service";
import { BadRequestError } from "../../utils/error";

export const createUserController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields = ["fullname", "email", "password", "mobile"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const body = req.body as CreateUserInput;
        const user  = await createUserService(body);
        res.status(200).json({message: `User created successfully.`, data: user});
    } 
    catch (error) {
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
export const getSingleUserOfWorkspaceController = async(req: Request, res: Response, next: NextFunction)=>{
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

        const targetUserId = req.params.userId as string;

        const user = await getSingleUserOfWorkspaceService(workspaceId, targetUserId);
        res.status(200).json({message: `Single user of your workspace fetch successfully.`, data: user});
    } 
    catch (error) {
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
