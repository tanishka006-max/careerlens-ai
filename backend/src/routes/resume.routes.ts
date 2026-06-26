import { Router, Request, Response, NextFunction } from "express";
import multer from "multer";
import { uploadAndAnalyze, getLatestAnalysis, getHistory } from "../controllers/resume.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed. Please upload your resume in PDF format."));
    }
  },
});

// Multer error handler middleware
function handleMulterError(err: any, req: Request, res: Response, next: NextFunction) {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ error: "File is too large. Maximum size allowed is 5MB." });
    }
    return res.status(400).json({ error: err.message });
  }
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
}

router.post("/upload", authMiddleware, upload.single("resume"), handleMulterError, uploadAndAnalyze);
router.get("/latest", authMiddleware, getLatestAnalysis);
router.get("/history", authMiddleware, getHistory);

export default router;