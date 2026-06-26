"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Upload, Trash2, Eye, Star, ArrowRight, Calendar } from "lucide-react";

function scoreColor(score: number) {
  if (score >= 85) return "#4ade80";
  if (score >= 70) return "#fbbf24";
  return "#f87171";
}

export default function HistoryPage() {
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) { router.push("/login"); return; }

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/resume/history`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();
      setHistory(data.resumes || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const firstScore = history.length > 0 ? history[history.length - 1]?.analysis?.atsScore : null;
  const latestScore = history.length > 0 ? history[0]?.analysis?.atsScore : null;
  const improvement = firstScore && latestScore ? latestScore - firstScore : 0;

  if (loading) return (
    <div style={{ padding: "40px", color: "white" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "20px", height: "20px", border: "2px solid rgba(255,255,255,0.2)", borderTop: "2px solid #a855f7", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        Loading history...
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px" }}>
        <div>
          <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Your Documents</p>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>Resume History</h1>
          <p style={{ fontSize: "14px", color: "#64748b" }}>Track your progress across resume versions over time.</p>
        </div>
        <Link href="/upload" style={{
          display: "flex", alignItems: "center", gap: "8px",
          padding: "12px 20px", borderRadius: "12px", textDecoration: "none",
          fontSize: "13px", fontWeight: 600, color: "white",
          background: "linear-gradient(135deg, #7c3aed, #a855f7)",
          boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
        }}>
          <Upload size={15} /> Upload New
        </Link>
      </div>

      {/* Progress banner */}
      {history.length > 1 && improvement > 0 && (
        <div style={{
          borderRadius: "16px", padding: "20px 24px", marginBottom: "28px",
          background: "linear-gradient(135deg, rgba(74,222,128,0.1), rgba(34,197,94,0.04))",
          border: "1px solid rgba(74,222,128,0.2)",
          display: "flex", alignItems: "center", gap: "16px",
        }}>
          <div style={{ width: "44px", height: "44px", borderRadius: "12px", background: "rgba(74,222,128,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Star size={20} color="#4ade80" />
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "white", marginBottom: "2px" }}>
              Your ATS score improved by {improvement} points! 🎉
            </div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>
              From {firstScore}% on your first upload to {latestScore}% now.
            </div>
          </div>
        </div>
      )}

      {/* Empty state */}
      {history.length === 0 ? (
        <div style={{
          borderRadius: "16px", padding: "60px 24px", textAlign: "center",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <FileText size={36} color="#334155" style={{ margin: "0 auto 16px" }} />
          <div style={{ fontSize: "15px", fontWeight: 600, color: "white", marginBottom: "6px" }}>No resumes yet</div>
          <div style={{ fontSize: "13px", color: "#64748b", marginBottom: "20px" }}>Upload your first resume to start tracking progress.</div>
          <Link href="/upload" style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            padding: "10px 18px", borderRadius: "10px", textDecoration: "none",
            fontSize: "13px", fontWeight: 600, color: "white",
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
          }}>
            Upload Resume <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {history.map((item, idx) => (
            <div key={item.id} style={{
              display: "flex", alignItems: "center", gap: "16px",
              padding: "18px 20px", borderRadius: "16px",
              background: idx === 0 ? "rgba(139,92,246,0.07)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${idx === 0 ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.06)"}`,
            }}>
              <div style={{
                width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <FileText size={18} color="#a855f7" />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "white" }}>{item.fileName}</span>
                  {idx === 0 && (
                    <span style={{ fontSize: "10px", fontWeight: 700, padding: "2px 8px", borderRadius: "20px", background: "rgba(139,92,246,0.2)", color: "#c4b5fd" }}>
                      LATEST
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "12px", color: "#64748b" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Calendar size={11} />
                    {new Date(item.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  {item.analysis?.predictedRole && (
                    <><span>•</span><span>{item.analysis.predictedRole}</span></>
                  )}
                </div>
              </div>

              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ fontSize: "20px", fontWeight: 800, color: scoreColor(item.analysis?.atsScore || 0) }}>
                  {item.analysis?.atsScore || "—"}%
                </div>
                <div style={{ fontSize: "10px", color: "#475569" }}>ATS Score</div>
              </div>

              <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                <button onClick={() => {
                  if (item.analysis) {
                    localStorage.setItem("latestAnalysis", JSON.stringify(item.analysis));
                    router.push("/analysis");
                  }
                }} style={{
                  width: "34px", height: "34px", borderRadius: "9px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  color: "#94a3b8", cursor: "pointer",
                }}>
                  <Eye size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}