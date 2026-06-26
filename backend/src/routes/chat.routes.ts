import { Router } from "express";
import { sendMessage, getChatHistory, clearChat } from "../controllers/chat.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/message", authMiddleware, sendMessage);
router.get("/history", authMiddleware, getChatHistory);
router.delete("/clear", authMiddleware, clearChat);

export default router;