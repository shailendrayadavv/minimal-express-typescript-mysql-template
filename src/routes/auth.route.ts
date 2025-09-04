import { AuthController } from "@controllers/auth.controller";
import { UserController } from "@controllers/user.controller";
import { Router } from "express";

const router = Router();
const controller = new AuthController();
router.post("/login", controller.login);
router.post("/refresh-token", controller.refreshToken);

export default router;
