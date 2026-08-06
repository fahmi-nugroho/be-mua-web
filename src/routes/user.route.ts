import { Router } from "express";
import userController from "../controllers/user.controller.ts";
import checkAuth from "../middlewares/auth.middleware.ts";
import authorize from "../middlewares/authorize.middleware.ts";

const router = Router();
router.use(checkAuth, authorize("SUPER_ADMIN"));

router.get("/", userController.getUser);
router.post("/", userController.createUser);
router.put("/:userId", userController.updateUser);
router.delete("/:userId", userController.deleteUser);

export default router;
