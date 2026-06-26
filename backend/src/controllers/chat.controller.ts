import { Response } from "express";
import prisma from "../config/db";
import { chatWithMentor } from "../services/claude.service";
import { AuthRequest } from "../middleware/auth.middleware";

export async function sendMessage(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const { message } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Get user's latest resume for context
    const latestResume = await prisma.resume.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
      select: { rawText: true },
    });

    // Get conversation history (last 10 messages)
    const history = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      take: 10,
      select: { role: true, content: true },
    });

    // Save user message
    await prisma.chatMessage.create({
      data: { userId, role: "user", content: message },
    });

    // Get AI response
    const aiResponse = await chatWithMentor(
      message,
      latestResume?.rawText || "",
      history as { role: "user" | "assistant"; content: string }[]
    );

    // Save assistant message
    await prisma.chatMessage.create({
      data: { userId, role: "assistant", content: aiResponse },
    });

    res.json({ reply: aiResponse });
  } catch (err: any) {
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message || "Failed to get response" });
  }
}

export async function getChatHistory(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const messages = await prisma.chatMessage.findMany({
      where: { userId },
      orderBy: { createdAt: "asc" },
      select: { role: true, content: true, createdAt: true },
    });

    res.json({ messages });
  } catch (err) {
    console.error("Chat history error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

export async function clearChat(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    await prisma.chatMessage.deleteMany({ where: { userId } });
    res.json({ message: "Chat cleared" });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
}