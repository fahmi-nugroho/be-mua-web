import { Router } from "express";
import blockedDateController from "../controllers/blocked-date.controller.ts";

const router = Router();

router.get("/", blockedDateController.getBlockedDate);
router.post("/", blockedDateController.createBlockedDate);
router.put("/:blockedDateId", blockedDateController.updateBlockedDate);
router.delete("/:blockedDateId", blockedDateController.deleteBlockedDate);

export default router;
