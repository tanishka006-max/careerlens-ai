import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export interface AnalysisResult {
  overallScore: number;
  atsScore: number;
  impactScore: number;
  matchScore: number | null;
  predictedRole: string;
  confidence: number;
  skills: string[];
  missingKeywords: string[];
  feedback: { type: "strength" | "weakness" | "suggestion"; text: string }[];
  roadmap: { week: number; title: string; tasks: string[] }[];
  courses: { title: string; platform: string; url: string }[];
}

function heuristicResumeCheck(text: string): { pass: boolean; reason: string } {
  if (text.trim().length < 150) return { pass: false, reason: "Document is too short to be a resume." };

  const hardRejects = [
    /\b(class\s+diagram|sequence\s+diagram|use\s+case\s+diagram|er\s+diagram|uml\s+diagram)\b/i,
    /\b(<<interface>>|<<abstract>>|<<extends>>|<<implements>>)\b/i,
    /\b(marks?\s+obtained|total\s+marks|out\s+of\s+\d+|question\s+paper|exam\s+paper)\b/i,
    /\b(invoice\s+no|bill\s+to|gst\s+number|hsn\s+code|amount\s+due)\b/i,
    /\b(research\s+abstract|doi:|ieee|springer|published\s+in)\b/i,
    /\b(enrollment\s+no|roll\s+no|subject\s+code|assignment\s+no)\b/i,
  ];

  for (const pattern of hardRejects) {
    if (pattern.test(text)) return { pass: false, reason: "This appears to be a non-resume document (class diagram, invoice, exam paper, etc.)" };
  }

  const resumeSignals = [
    /\b[a-z0-9._%+-]{2,}@[a-z0-9.-]+\.[a-z]{2,}\b/i,
    /(\+91[-\s]?)?[6-9]\d{9}|\(\d{3}\)\s?\d{3}[-.\s]?\d{4}/,
    /\b(work\s+experience|professional\s+experience|employment\s+history)\b/i,
    /\b(career\s+objective|professional\s+summary|about\s+me|profile\s+summary)\b/i,
    /(?<![\/A-Z])\b(b\.?tech|m\.?tech|b\.?e\.?|b\.?sc|m\.?sc|bca|mca|mba)\b(?![\/A-Z0-9])/i,
    /\b(technical\s+skills|key\s+skills|core\s+competencies)\s*:/i,
    /\b(i\s+hereby\s+declare|declaration)\b/i,
    /\b(hobbies|date\s+of\s+birth|father.s\s+name|marital\s+status)\b/i,
  ];

  const matched = resumeSignals.filter((s) => s.test(text)).length;
  if (matched < 2) return { pass: false, reason: "This does not appear to be a resume. Missing essential resume content." };
  return { pass: true, reason: "ok" };
}

async function aiResumeCheck(text: string): Promise<{ isResume: boolean; reason: string }> {
  const prompt = `You are a strict document classifier. Answer ONLY these 4 questions about the document:

1. Does this document belong to a specific real person (not a company/institution/project)?
2. Does it contain a real phone number or real personal email (like john@gmail.com — NOT code attributes like "email: String")?
3. Does it contain job titles with employer names OR educational degrees with actual institution names?
4. Is the PRIMARY PURPOSE of this document to help a person apply for jobs?

Document:
"""
${text.slice(0, 2500)}
"""

Be VERY strict. A class diagram, invoice, certificate, assignment should get mostly NO.
Reply ONLY with valid JSON: {"q1":"YES or NO","q2":"YES or NO","q3":"YES or NO","q4":"YES or NO"}`;

  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
      max_tokens: 80,
    });
    const raw = response.choices[0]?.message?.content || "";
    const answers = JSON.parse(raw.replace(/```json|```/g, "").trim());
    const yesCount = Object.values(answers).filter((v) => v === "YES").length;
    if (yesCount >= 3) return { isResume: true, reason: "Document verified as a resume." };
    return { isResume: false, reason: `This does not appear to be a resume (only ${yesCount}/4 resume criteria met). Please upload a proper resume or CV.` };
  } catch {
    return { isResume: false, reason: "Could not verify this as a resume. Please upload a proper resume/CV." };
  }
}

export async function checkIfResume(text: string): Promise<{ isResume: boolean; reason: string }> {
  const heuristic = heuristicResumeCheck(text);
  if (!heuristic.pass) return { isResume: false, reason: heuristic.reason };
  return await aiResumeCheck(text);
}

export async function analyzeResume(resumeText: string, jobDescription?: string): Promise<AnalysisResult> {
  const prompt = `You are an expert resume analyst. Analyze the resume below${jobDescription ? " against the job description provided" : ""}.

RESUME:
${resumeText}

${jobDescription ? "JOB DESCRIPTION:\n" + jobDescription : ""}

Return ONLY valid JSON (no markdown, no explanation):
{"overallScore":<0-100>,"atsScore":<0-100>,"impactScore":<0-100>,"matchScore":<0-100 or null>,"predictedRole":"<role>","confidence":<0-100>,"skills":["...up to 10"],"missingKeywords":["...up to 6"],"feedback":[{"type":"strength","text":"..."},{"type":"strength","text":"..."},{"type":"weakness","text":"..."},{"type":"weakness","text":"..."},{"type":"suggestion","text":"..."},{"type":"suggestion","text":"..."},{"type":"suggestion","text":"..."}],"roadmap":[{"week":1,"title":"...","tasks":["...","...","..."]},{"week":2,"title":"...","tasks":["...","...","..."]},{"week":3,"title":"...","tasks":["...","...","..."]},{"week":4,"title":"...","tasks":["...","...","..."]}],"courses":[{"title":"...","platform":"...","url":"..."},{"title":"...","platform":"...","url":"..."},{"title":"...","platform":"...","url":"..."}]}`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.3,
    max_tokens: 4000,
  });
  const text = response.choices[0]?.message?.content || "";
  return JSON.parse(text.replace(/```json|```/g, "").trim()) as AnalysisResult;
}

export async function chatWithMentor(userMessage: string, resumeContext: string, conversationHistory: { role: "user" | "assistant"; content: string }[]): Promise<string> {
  const messages = [
    { role: "system" as const, content: `You are an experienced friendly AI career mentor on CareerLens.\n\nResume context:\n${resumeContext || "No resume uploaded yet."}` },
    ...conversationHistory.map((m) => ({ role: m.role as "user" | "assistant", content: m.content })),
    { role: "user" as const, content: userMessage },
  ];
  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages,
    temperature: 0.7,
    max_tokens: 500,
  });
  return response.choices[0]?.message?.content || "Sorry, I could not generate a response.";
}