import { Router } from "express";
import { loginController } from "./auth.controller";

const AuthRouter = Router();

AuthRouter.post("/login", loginController)

export default AuthRouter;