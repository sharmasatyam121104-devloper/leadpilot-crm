import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { loginController, logoutController, meController, signupWithWorkspaceController } from "./auth.controller";

const AuthRouter = Router();

AuthRouter.post("/login", loginController)
AuthRouter.post("/signup-with-workspace", signupWithWorkspaceController)
AuthRouter.get("/me", authMiddleware, meController)
AuthRouter.post("/logout", authMiddleware, logoutController)

export default AuthRouter;