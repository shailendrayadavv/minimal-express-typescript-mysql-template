import { UserController } from "@controllers/user.controller";
import { Router } from "express";

const router = Router();
const controller = new UserController();
router.post("/", controller.create);

export default router;
