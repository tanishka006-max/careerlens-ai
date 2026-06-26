import { Router, Request, Response } from "express";
import prisma from "../config/db";

const router = Router();

// Admin auth middleware inline
const adminAuth = (req: any, res: Response, next: any) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "No token" });

  try {
    const jwt = require("jsonwebtoken");
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== "admin")
      return res.status(403).json({ error: "Admin access only" });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

// All users
// All users — ye change karo
router.get("/users", adminAuth, async (req: any, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true, name: true, email: true,
        createdAt: true, role: true,
        resumes: { select: { id: true, createdAt: true } }  // atsScore hatao
      },
      orderBy: { createdAt: "desc" }
    });
    res.json({ users });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
// All resumes
// All resumes — Analysis bhi include karo
router.get("/resumes", adminAuth, async (req: any, res: Response) => {
  try {
    const resumes = await prisma.resume.findMany({
      include: { 
        user: { select: { name: true, email: true } },
        analysis: { select: { atsScore: true, predictedRole: true } }  // 👈 ye add karo
      },
      orderBy: { createdAt: "desc" }
    });
    res.json({ resumes });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Analytics — Analysis model se atsScore lo
router.get("/analytics", adminAuth, async (req: any, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalResumes = await prisma.resume.count();

    const analyses = await prisma.analysis.findMany({
      select: { atsScore: true, createdAt: true }
    });

    const avgScore = analyses.length > 0
      ? Math.round(analyses.reduce((a, r) => a + (r.atsScore || 0), 0) / analyses.length)
      : 0;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentUploads = analyses.filter(r => new Date(r.createdAt) > sevenDaysAgo).length;

    res.json({ totalUsers, totalResumes, avgScore, recentUploads });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});
export default router;