import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { authorizeRoles } from "../../middlewares/authorize.middleware";
import { ChangeUserStatusController, createUserController, getAllUserOfWorkspaceController, getSingleUserOfWorkspaceController, updateUserDataController } from "./user.controller";

const UserRouter = Router()

UserRouter.post("/", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead"), createUserController)
UserRouter.get("/", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead", "sales_executive", "support"), getAllUserOfWorkspaceController)
UserRouter.get("/:userId", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead", "sales_executive", "support"), getSingleUserOfWorkspaceController)
UserRouter.patch("/:userId", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead", "sales_executive", "support"), updateUserDataController)
UserRouter.patch("/status/:userId", authMiddleware, authorizeRoles("owner", "admin", "sales_manager", "team_lead"), ChangeUserStatusController)

export default UserRouter;
