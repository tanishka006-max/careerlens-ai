import { Response } from "express";
import prisma from "../config/db";
import { extractTextFromPdf } from "../services/pdf.service";
import { analyzeResume, checkIfResume } from "../services/claude.service";
import { AuthRequest } from "../middleware/auth.middleware";

export async function uploadAndAnalyze(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;
    const file = req.file;
    const { jobDescription } = req.body;

    if (!file) {
      return res.status(400).json({ error: "No resume file uploaded" });
    }

    if (file.mimetype !== "application/pdf") {
      return res.status(400).json({ error: "Only PDF files are accepted." });
    }

    const resumeText = await extractTextFromPdf(file.buffer);

    console.log("TEXT SAMPLE:", resumeText.substring(0,200)); const resumeCheck = await checkIfResume(resumeText); console.log("CHECK RESULT:", JSON.stringify(resumeCheck));
    if (!resumeCheck.isResume) {
      return res.status(400).json({
        error: `Invalid document: ${resumeCheck.reason}. Please upload your actual resume/CV in PDF format.`,
      });
    }

    const resume = await prisma.resume.create({
      data: {
        userId,
        fileName: file.originalname,
        rawText: resumeText,
        jobDescription: jobDescription || null,
      },
    });

    const result = await analyzeResume(resumeText, jobDescription);

    const analysis = await prisma.analysis.create({
      data: {
        resumeId: resume.id,
        overallScore: result.overallScore,
        atsScore: result.atsScore,
        impactScore: result.impactScore,
        matchScore: result.matchScore,
        predictedRole: result.predictedRole,
        confidence: result.confidence,
        skills: result.skills,
        missingKeywords: result.missingKeywords,
        feedback: result.feedback,
        roadmap: result.roadmap,
        courses: result.courses,
      },
    });

    res.status(201).json({
      message: "Resume analyzed successfully",
      resumeId: resume.id,
      analysis,
    });
  } catch (err: any) {
    console.error("Resume analysis error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze resume" });
  }
}

export async function getLatestAnalysis(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const resume = await prisma.resume.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { analysis: true },
    });

    if (!resume || !resume.analysis) {
      return res.status(404).json({ error: "No resume analysis found. Please upload a resume first." });
    }

    res.json({ resume, analysis: resume.analysis });
  } catch (err) {
    console.error("Get analysis error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

export async function getHistory(req: AuthRequest, res: Response) {
  try {
    const userId = req.user!.userId;

    const resumes = await prisma.resume.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { analysis: true },
    });

    res.json({ resumes });
  } catch (err) {
    console.error("Get history error:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
}

