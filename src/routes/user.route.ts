import { Router } from "express";
import userController from "../controllers/user.controller.ts";

const router = Router();

router.get("/", userController.getUser);
router.post("/", userController.createUser);
router.put("/:userId", userController.updateUser);
router.delete("/:userId", userController.deleteUser);

export default router;
