import { Router, type Request } from "express";
import multer, { type FileFilterCallback } from "multer";
import portofolioController from "../controllers/portofolio.controller.ts";
import path from "path";
import { ResponseError } from "../error/response-error.ts";
import checkAuth from "../middlewares/auth.middleware.ts";
import authorize from "../middlewares/authorize.middleware.ts";

const router = Router();
router.use(checkAuth, authorize("SUPER_ADMIN"));

// Konfigurasi filter khusus gambar
const imageFilter = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  // 1. Cek tipe MIME (harus diawali dengan 'image/')
  const isMimeValid = file.mimetype.startsWith("image/");

  // 2. Cek ekstensi file (opsional, untuk keamanan ganda)
  const allowedExtensions = /jpeg|jpg|png|gif|webp/;
  const isExtValid = allowedExtensions.test(
    path.extname(file.originalname).toLowerCase(),
  );

  if (isMimeValid && isExtValid) {
    cb(null, true); // Terima file
  } else {
    cb(new ResponseError(400, "Hanya file gambar yang diperbolehkan!"));
  }
};
const upload = multer({
  dest: "uploads/",
  fileFilter: imageFilter,
  limits: { fileSize: 5000000 },
});
const uploadMiddleware = upload.fields([
  { name: "beforeImage", maxCount: 1 },
  { name: "afterImage", maxCount: 1 },
]);

router.get("/", portofolioController.getPortofolio);
router.post("/", uploadMiddleware, portofolioController.createPortofolio);
router.put(
  "/:portofolioId",
  uploadMiddleware,
  portofolioController.updatePortofolio,
);
router.delete("/:portofolioId", portofolioController.deletePortofolio);

export default router;
