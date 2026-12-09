import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorizeRoles } from "../../middlewares/authorize.middleware";
import { getMyWorkSpaceController, getWorkspaceByIdController, updateWorkSpaceController } from "./workspace.controller";

const WorkSpaceRouter = Router()

// POST /workspaces disabled: 1 user = 1 workspace. Workspace sirf POST /auth/signup-with-workspace se banega.
WorkSpaceRouter.get("/", getMyWorkSpaceController)
WorkSpaceRouter.get("/:id", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead", "sales_executive", "support"), getWorkspaceByIdController)
WorkSpaceRouter.put('/:name', authMiddleware, authorizeRoles("owner", "admin"), updateWorkSpaceController)

export default WorkSpaceRouter;