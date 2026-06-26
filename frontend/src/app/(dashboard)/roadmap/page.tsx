"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MessageCircle, CheckCircle, Circle, ExternalLink, Upload } from "lucide-react";

export default function RoadmapPage() {
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completedWeeks, setCompletedWeeks] = useState<number[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // First try localStorage
        const saved = localStorage.getItem("latestAnalysis");
        if (saved) {
          setAnalysis(JSON.parse(saved));
          setLoading(false);
          return;
        }

        // Otherwise fetch from backend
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

    fetchData();
  }, [router]);

  const toggleWeek = (week: number) => {
    setCompletedWeeks(prev =>
      prev.includes(week) ? prev.filter(w => w !== week) : [...prev, week]
    );
  };

  if (loading) return (
    <div style={{ padding: "40px", color: "white" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "20px", height: "20px", border: "2px solid rgba(255,255,255,0.2)", borderTop: "2px solid #a855f7", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
        Loading your roadmap...
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!analysis) return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <h1 style={{ fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "12px" }}>No Roadmap Yet</h1>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>Upload your resume first to get your personalized roadmap.</p>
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

  const roadmap = Array.isArray(analysis.roadmap) ? analysis.roadmap : [];
  const courses = Array.isArray(analysis.courses) ? analysis.courses : [];
  const doneCount = completedWeeks.length;

  return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "28px" }}>
        <div>
          <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Your Personalized Plan</p>
          <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>
            {roadmap.length}-Week Career Roadmap
          </h1>
          <p style={{ fontSize: "14px", color: "#64748b" }}>
            Tailored to close your skill gaps for{" "}
            <span style={{ color: "#a855f7", fontWeight: 600 }}>{analysis.predictedRole}</span>
          </p>
        </div>
        <Link href="/chat" style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "10px 16px", borderRadius: "10px", textDecoration: "none",
          fontSize: "13px", fontWeight: 600, color: "#a855f7",
          background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.2)",
        }}>
          <MessageCircle size={14} /> Ask mentor
        </Link>
      </div>

      {/* Progress bar */}
      <div style={{
        borderRadius: "16px", padding: "20px 24px", marginBottom: "28px",
        background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, color: "white" }}>Overall Progress</span>
          <span style={{ fontSize: "13px", color: "#a855f7", fontWeight: 700 }}>
            {doneCount}/{roadmap.length} weeks
          </span>
        </div>
        <div style={{ height: "6px", borderRadius: "3px", background: "rgba(255,255,255,0.06)" }}>
          <div style={{
            width: `${roadmap.length > 0 ? (doneCount / roadmap.length) * 100 : 0}%`,
            height: "6px", borderRadius: "3px",
            background: "linear-gradient(90deg, #7c3aed, #a855f7)",
            transition: "width 0.5s ease",
          }} />
        </div>
        <p style={{ fontSize: "12px", color: "#475569", marginTop: "8px" }}>
          Click on a week to mark it as complete ✓
        </p>
      </div>

      {/* Roadmap weeks */}
      <div style={{ position: "relative", marginBottom: "40px" }}>
        <div style={{ position: "absolute", left: "19px", top: 0, bottom: 0, width: "2px", background: "rgba(139,92,246,0.15)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {roadmap.map((week: any, i: number) => {
            const isDone = completedWeeks.includes(week.week);
            return (
              <div key={i} style={{ display: "flex", gap: "20px", position: "relative" }}>
                <div style={{ flexShrink: 0, zIndex: 1, cursor: "pointer" }} onClick={() => toggleWeek(week.week)}>
                  {isDone
                    ? <CheckCircle size={20} color="#a855f7" fill="rgba(168,85,247,0.2)" />
                    : <Circle size={20} color="rgba(255,255,255,0.15)" />
                  }
                </div>
                <div style={{
                  flex: 1, borderRadius: "14px", padding: "18px 20px",
                  background: isDone ? "rgba(139,92,246,0.08)" : "rgba(255,255,255,0.02)",
                  border: `1px solid ${isDone ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.06)"}`,
                  cursor: "pointer", transition: "all 0.2s",
                }} onClick={() => toggleWeek(week.week)}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                    <div>
                      <span style={{ fontSize: "11px", color: "#8b5cf6", fontWeight: 700, marginRight: "8px" }}>
                        WEEK {week.week}
                      </span>
                      <span style={{ fontSize: "14px", fontWeight: 700, color: isDone ? "white" : "#94a3b8" }}>
                        {week.title}
                      </span>
                    </div>
                    {isDone && <span style={{ fontSize: "11px", color: "#a855f7", fontWeight: 600 }}>✓ Complete</span>}
                  </div>
                  <ul style={{ display: "flex", flexDirection: "column", gap: "6px", paddingLeft: 0, listStyle: "none", margin: 0 }}>
                    {Array.isArray(week.tasks) && week.tasks.map((task: string, j: number) => (
                      <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13px", color: "#64748b" }}>
                        <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#8b5cf6", marginTop: "6px", flexShrink: 0 }} />
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Courses */}
      {courses.length > 0 && (
        <>
          <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#94a3b8", marginBottom: "14px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Recommended Courses
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            {courses.map((c: any, i: number) => (
              <a key={i} href={c.url} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "16px 18px", borderRadius: "14px", textDecoration: "none",
                background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
                transition: "all 0.2s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.3)"; e.currentTarget.style.background = "rgba(139,92,246,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
              >
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "white", marginBottom: "3px" }}>{c.title}</div>
                  <div style={{ fontSize: "12px", color: "#475569" }}>{c.platform}</div>
                </div>
                <ExternalLink size={14} color="#8b5cf6" />
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}