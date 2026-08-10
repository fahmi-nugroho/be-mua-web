import { Router } from "express";
import portofolioCategoryController from "../controllers/portofolio-category.controller.ts";
import checkAuth from "../middlewares/auth.middleware.ts";
import authorize from "../middlewares/authorize.middleware.ts";

const router = Router();
router.use(checkAuth, authorize("SUPER_ADMIN"));

router.get("/", portofolioCategoryController.getPortofolioCategory);
router.post("/", portofolioCategoryController.createPortofolioCategory);
router.put(
  "/:portofolioCategoryId",
  portofolioCategoryController.updatePortofolioCategory,
);
router.delete(
  "/:portofolioCategoryId",
  portofolioCategoryController.deletePortofolioCategory,
);

export default router;
