import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorizeRoles } from "../../middlewares/authorize.middleware";
import { createWorkSpaceController, getMyWorkSpaceController, getWorkspaceByIdController, updateWorkSpaceController } from "./workspace.controller";

const WorkSpaceRouter = Router()

WorkSpaceRouter.post("/", createWorkSpaceController)
WorkSpaceRouter.get("/", getMyWorkSpaceController)
WorkSpaceRouter.get("/:id", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead", "sales_executive", "support"), getWorkspaceByIdController)
WorkSpaceRouter.put('/:name', updateWorkSpaceController)

export default WorkSpaceRouter;