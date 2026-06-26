export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ResumeAnalysis {
  atsScore: number;
  impactScore: number;
  overallScore: number;
  matchScore: number;
  skills: string[];
  missingKeywords: string[];
  predictedRole: string;
  confidence: number;
  feedback: {
    type: "strength" | "weakness" | "suggestion";
    text: string;
  }[];
  skillGaps: string[];
  roadmap: {
    week: number;
    title: string;
    tasks: string[];
    done: boolean;
  }[];
  courses: {
    title: string;
    platform: string;
    url: string;
  }[];
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  time: string;
}
