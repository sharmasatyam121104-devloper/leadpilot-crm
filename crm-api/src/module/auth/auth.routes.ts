import { Router } from "express";
import { loginController, signupWithWorkspaceController } from "./auth.controller";

const AuthRouter = Router();

AuthRouter.post("/login", loginController)
AuthRouter.post("/signup-with-workspace", signupWithWorkspaceController)

export default AuthRouter;