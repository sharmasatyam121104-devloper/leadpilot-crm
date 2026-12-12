import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { assignLeadController, createLeadController } from "./lead.controller";

const LeadRouter = Router();

LeadRouter.post("/", authMiddleware, createLeadController);
LeadRouter.patch("/:id/assign", authMiddleware, assignLeadController);

export default LeadRouter;
