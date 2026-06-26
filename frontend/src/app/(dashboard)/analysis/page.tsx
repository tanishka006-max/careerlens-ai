"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Upload } from "lucide-react";

const typeConfig: Record<string, { color: string; bg: string; border: string; label: string }> = {
  strength: { color: "#4ade80", bg: "rgba(74,222,128,0.1)", border: "rgba(74,222,128,0.2)", label: "Strength" },
  weakness: { color: "#f87171", bg: "rgba(248,113,113,0.1)", border: "rgba(248,113,113,0.2)", label: "Weakness" },
  suggestion: { color: "#fbbf24", bg: "rgba(251,191,36,0.1)", border: "rgba(251,191,36,0.2)", label: "Suggestion" },
};

function ScoreRing({ score, label, color }: { score: number; label: string; color: string }) {
  const r = 36, circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
      <svg width="88" height="88" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="7" />
        <circle cx="44" cy="44" r={r} fill="none" stroke={color} strokeWidth="7"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform="rotate(-90 44 44)" />
        <text x="44" y="50" textAnchor="middle" fill="white"
          style={{ fontSize: "18px", fontWeight: 800, fontFamily: "monospace" }}>{score}</text>
      </svg>
      <span style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
    </div>
  );
}

export default function AnalysisPage() {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // First try localStorage (just uploaded)
    const saved = localStorage.getItem("latestAnalysis");
    if (saved) {
      setAnalysis(JSON.parse(saved));
      setLoading(false);
      return;
    }

    // Otherwise fetch from backend
    const fetchAnalysis = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) { router.push("/login"); return; }

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/resume/latest`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        if (res.status === 404) {
          setAnalysis(null);
          setLoading(false);
          return;
        }

        const data = await res.json();
        setAnalysis(data.analysis);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, [router]);

  if (loading) return (
    <div style={{ padding: "40px", color: "white" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "20px", height: "20px", border: "2px solid rgba(255,255,255,0.2)", borderTop: "2px solid #a855f7", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        Loading your analysis...
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!analysis) return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <h1 style={{ fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "12px" }}>No Analysis Yet</h1>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>Upload your resume to get your AI-powered analysis.</p>
      <Link href="/upload" style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        padding: "12px 20px", borderRadius: "12px", textDecoration: "none",
        fontSize: "14px", fontWeight: 600, color: "white",
        background: "linear-gradient(135deg, #7c3aed, #a855f7)",
      }}>
        <Upload size={16} /> Upload Resume
      </Link>
    </div>
  );

  const feedback = Array.isArray(analysis.feedback) ? analysis.feedback : [];
  const skills = Array.isArray(analysis.skills) ? analysis.skills : [];
  const missing = Array.isArray(analysis.missingKeywords) ? analysis.missingKeywords : [];

  return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "28px" }}>
        <div>
          <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>AI Analysis Complete</p>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>Your Results</h1>
        </div>
        <Link href="/upload" style={{
          display: "flex", alignItems: "center", gap: "6px", padding: "10px 16px",
          borderRadius: "10px", textDecoration: "none", fontSize: "13px", fontWeight: 600,
          color: "#a855f7", background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)",
        }}>
          <Upload size={14} /> Re-upload
        </Link>
      </div>

      {/* Scores */}
      <div style={{ borderRadius: "20px", padding: "28px 32px", marginBottom: "16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "24px" }}>
          <ScoreRing score={analysis.overallScore} label="Overall" color="#8b5cf6" />
          <ScoreRing score={analysis.atsScore} label="ATS" color="#a855f7" />
          <ScoreRing score={analysis.impactScore} label="Impact" color="#c084fc" />
          {analysis.matchScore && <ScoreRing score={analysis.matchScore} label="Job Match" color="#7c3aed" />}
        </div>
      </div>

      {/* Predicted Role */}
      <div style={{
        borderRadius: "16px", padding: "20px 24px", marginBottom: "16px",
        background: "linear-gradient(135deg, rgba(124,58,237,0.12), rgba(168,85,247,0.06))",
        border: "1px solid rgba(139,92,246,0.2)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: "12px", color: "#64748b", marginBottom: "4px" }}>Predicted Best-Fit Role</div>
          <div style={{ fontSize: "20px", fontWeight: 800, color: "white" }}>{analysis.predictedRole}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "28px", fontWeight: 900, color: "#a855f7" }}>{analysis.confidence}%</div>
          <div style={{ fontSize: "12px", color: "#64748b" }}>confidence</div>
        </div>
      </div>

      {/* Skills + Missing */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "16px" }}>
        <div style={{ borderRadius: "16px", padding: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "12px" }}>Skills Detected</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {skills.map((s: string) => (
              <span key={s} style={{ fontSize: "12px", padding: "4px 10px", borderRadius: "6px", fontWeight: 500, background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)", color: "#c4b5fd" }}>{s}</span>
            ))}
          </div>
        </div>
        <div style={{ borderRadius: "16px", padding: "20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#94a3b8", marginBottom: "12px" }}>Missing Keywords</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {missing.map((s: string) => (
              <span key={s} style={{ fontSize: "12px", padding: "4px 10px", borderRadius: "6px", fontWeight: 500, background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.25)", color: "#fbbf24" }}>{s}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Feedback */}
      <div style={{ borderRadius: "16px", padding: "24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", marginBottom: "20px" }}>
        <div style={{ fontSize: "14px", fontWeight: 700, color: "white", marginBottom: "14px" }}>Detailed Feedback</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {feedback.map((f: any, i: number) => {
            const c = typeConfig[f.type] || typeConfig.suggestion;
            return (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "12px", padding: "12px 16px", borderRadius: "12px", background: c.bg, border: `1px solid ${c.border}` }}>
                <span style={{ fontSize: "11px", fontWeight: 700, padding: "2px 8px", borderRadius: "6px", color: c.color, background: `${c.color}20`, flexShrink: 0 }}>{c.label}</span>
                <p style={{ fontSize: "13px", color: "#94a3b8", margin: 0, lineHeight: 1.6 }}>{f.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <Link href="/roadmap" style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        padding: "14px 24px", borderRadius: "12px", textDecoration: "none",
        fontSize: "14px", fontWeight: 600, color: "white",
        background: "linear-gradient(135deg, #7c3aed, #a855f7)",
        boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
      }}>
        View My Roadmap <ArrowRight size={16} />
      </Link>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}