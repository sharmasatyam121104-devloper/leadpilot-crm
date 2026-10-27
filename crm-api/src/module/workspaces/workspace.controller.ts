import { Request, Response, NextFunction } from "express";
import { createWorkSpaceService, getMyWorkSpaceService, updateWorkSpaceService } from "./workspace.service";
import { CreateWorkspaceInput, UpdateWorkspaceInput } from "./workspace.interface";
import { BadRequestError } from "../../utils/error";

export const createWorkSpaceController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields = ["name"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const {name} = req.body as CreateWorkspaceInput;
        if(!name){
            throw new BadRequestError("Workspace name is required.");
        }
        const workspcae  = await createWorkSpaceService(name);
        res.status(200).json({message: "Workspace created successfully.", data: workspcae});
    } 
    catch (error) {
        next(error);
    }
}

export const getMyWorkSpaceController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const userId = req.params.id as string;
        if(!userId){
            throw new BadRequestError("User id is required.");
        }
        const myWorkSpace = await getMyWorkSpaceService(userId);
        res.status(200).json({message: "Workspace created successfully.", data: myWorkSpace});
    } 
    catch (error) {
       next(error);
    }
}


export const updateWorkSpaceController = async(req: Request, res: Response, next: NextFunction)=>{
    try {
        const allowedFields = ["name"];
        const bodyKeys = Object.keys(req.body || {});
        const extraFields = bodyKeys.filter(key => !allowedFields.includes(key));
        if (extraFields.length > 0) {
            throw new BadRequestError("Extra fields not allowed: " + extraFields.join(", "));
        }

        const {name} = req.body as UpdateWorkspaceInput;
        if(!name){
            throw new BadRequestError("Workspace name is required.");
        }

        const userId = req.params.id as string;
        if(!userId){
            throw new BadRequestError("User id is required.");
        }
        const workspcae  = await updateWorkSpaceService(name, userId);
        res.status(200).json({message: "Workspace  name updated successfully.", data: workspcae});
    } 
    catch (error) {
        next(error);
    }
}
