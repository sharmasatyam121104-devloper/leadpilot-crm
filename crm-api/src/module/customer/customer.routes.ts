import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { createCustomerController, findByPhoneController } from "./customer.controller";

const CustomerRouter = Router();

CustomerRouter.get("/phone/:phone", authMiddleware, findByPhoneController);
CustomerRouter.post("/", authMiddleware, createCustomerController);

export default CustomerRouter;
