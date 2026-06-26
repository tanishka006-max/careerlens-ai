"use client";
import Link from "next/link";
import { Upload, BarChart2, Map, MessageCircle, ArrowRight, FileText } from "lucide-react";

export default function DashboardPage() {
  const actions = [
    { href: "/upload", icon: <Upload size={20} />, title: "Upload Resume", desc: "Upload your PDF resume to get started", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.2)" },
    { href: "/analysis", icon: <BarChart2 size={20} />, title: "View Analysis", desc: "See your ATS score, skills & role predictions", color: "#a855f7", bg: "rgba(168,85,247,0.1)", border: "rgba(168,85,247,0.2)" },
    { href: "/roadmap", icon: <Map size={20} />, title: "My Roadmap", desc: "View your personalized skill-building plan", color: "#c084fc", bg: "rgba(192,132,252,0.1)", border: "rgba(192,132,252,0.2)" },
    { href: "/chat", icon: <MessageCircle size={20} />, title: "Career Mentor", desc: "Chat with your AI career advisor", color: "#7c3aed", bg: "rgba(124,58,237,0.1)", border: "rgba(124,58,237,0.2)" },
  ];

  return (
    <div style={{ padding: "40px 40px", color: "#ECECF1" }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <p style={{ fontSize: "12px", color: "#64748b", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Welcome back 👋</p>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>Your Career Dashboard</h1>
        <p style={{ fontSize: "14px", color: "#64748b" }}>Upload your resume to unlock all features.</p>
      </div>

      {/* Status banner */}
      <div style={{
        borderRadius: "16px", padding: "20px 24px", marginBottom: "32px",
        background: "linear-gradient(135deg, rgba(124,58,237,0.15), rgba(168,85,247,0.08))",
        border: "1px solid rgba(139,92,246,0.2)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "rgba(139,92,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FileText size={20} color="#a855f7" />
          </div>
          <div>
            <div style={{ fontSize: "14px", fontWeight: 600, color: "white", marginBottom: "2px" }}>No resume uploaded yet</div>
            <div style={{ fontSize: "12px", color: "#64748b" }}>Upload your resume to get your ATS score and career roadmap</div>
          </div>
        </div>
        <Link href="/upload" style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "10px 18px", borderRadius: "10px",
          fontSize: "13px", fontWeight: 600, color: "white", textDecoration: "none",
          background: "linear-gradient(135deg, #7c3aed, #a855f7)",
        }}>
          Upload now <ArrowRight size={14} />
        </Link>
      </div>

      {/* Quick actions */}
      <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#94a3b8", marginBottom: "16px", letterSpacing: "0.05em", textTransform: "uppercase" }}>Quick Actions</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "40px" }}>
        {actions.map((a) => (
          <Link key={a.href} href={a.href} style={{
            display: "flex", alignItems: "flex-start", gap: "14px",
            padding: "20px", borderRadius: "16px", textDecoration: "none",
            background: a.bg, border: `1px solid ${a.border}`,
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ padding: "10px", borderRadius: "10px", background: `${a.color}20`, color: a.color, flexShrink: 0 }}>
              {a.icon}
            </div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 600, color: "white", marginBottom: "4px" }}>{a.title}</div>
              <div style={{ fontSize: "12px", color: "#64748b", lineHeight: 1.5 }}>{a.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats placeholder */}
      <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#94a3b8", marginBottom: "16px", letterSpacing: "0.05em", textTransform: "uppercase" }}>Your Stats</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
        {[
          { label: "ATS Score", value: "—", sub: "Upload to calculate" },
          { label: "Skills Found", value: "—", sub: "Upload to discover" },
          { label: "Roadmap Progress", value: "—", sub: "Upload to generate" },
        ].map((s) => (
          <div key={s.label} style={{
            borderRadius: "16px", padding: "20px",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
          }}>
            <div style={{ fontSize: "11px", color: "#475569", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#334155", marginBottom: "4px" }}>{s.value}</div>
            <div style={{ fontSize: "12px", color: "#334155" }}>{s.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
