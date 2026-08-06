import { Router } from "express";
import blockedDateController from "../controllers/blocked-date.controller.ts";
import checkAuth from "../middlewares/auth.middleware.ts";
import authorize from "../middlewares/authorize.middleware.ts";

const router = Router();
router.use(checkAuth, authorize("SUPER_ADMIN"));

router.get("/", blockedDateController.getBlockedDate);
router.post("/", blockedDateController.createBlockedDate);
router.put("/:blockedDateId", blockedDateController.updateBlockedDate);
router.delete("/:blockedDateId", blockedDateController.deleteBlockedDate);

export default router;
