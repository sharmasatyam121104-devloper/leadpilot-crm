import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { loginController, logoutController, signupWithWorkspaceController } from "./auth.controller";

const AuthRouter = Router();

AuthRouter.post("/login", loginController)
AuthRouter.post("/signup-with-workspace", signupWithWorkspaceController)
AuthRouter.post("/logout", authMiddleware, logoutController)

export default AuthRouter;