"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, LogOut, FileText, Calendar } from "lucide-react";

function scoreColor(score: number) {
  if (score >= 85) return "#4ade80";
  if (score >= 70) return "#fbbf24";
  return "#f87171";
}

export default function AdminResumesPage() {
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) { router.push("/admin/login"); return; }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/resumes`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => { setResumes(data.resumes || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [router]);

  const logout = () => {
    localStorage.removeItem("adminToken");
    router.push("/admin/login");
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>Loading...</div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#ECECF1" }}>
      <div style={{
        padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Shield size={20} color="#a855f7" />
          <span style={{ fontWeight: 700, color: "white" }}>Admin Panel</span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/admin/dashboard" style={{ padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#94a3b8", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>Dashboard</Link>
          <Link href="/admin/users" style={{ padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#94a3b8", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>Users</Link>
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "8px", fontSize: "13px", color: "#f87171", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", cursor: "pointer" }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div style={{ padding: "40px" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "6px" }}>All Resumes</h1>
          <p style={{ fontSize: "14px", color: "#64748b" }}>{resumes.length} total uploads across all users</p>
        </div>

        <div style={{ borderRadius: "18px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{
            display: "grid", gridTemplateColumns: "2fr 2fr 2fr 1fr 1fr",
            padding: "14px 20px", background: "rgba(255,255,255,0.03)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            fontSize: "11px", color: "#475569", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
          }}>
            <span>File Name</span>
            <span>User</span>
            <span>Predicted Role</span>
            <span>ATS Score</span>
            <span>Date</span>
          </div>

          {resumes.map((r, idx) => (
            <div key={r.id} style={{
              display: "grid", gridTemplateColumns: "2fr 2fr 2fr 1fr 1fr",
              padding: "16px 20px", alignItems: "center",
              borderBottom: idx < resumes.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
              background: idx % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <FileText size={14} color="#a855f7" />
                <span style={{ fontSize: "13px", color: "white", fontWeight: 500 }}>{r.fileName}</span>
              </div>
              <div>
                <div style={{ fontSize: "13px", color: "white" }}>{r.user?.name}</div>
                <div style={{ fontSize: "11px", color: "#475569" }}>{r.user?.email}</div>
              </div>
              <div style={{ fontSize: "13px", color: "#94a3b8" }}>{r.analysis?.predictedRole || "—"}</div>
                <div style={{ fontSize: "16px", fontWeight: 800, color: scoreColor(r.analysis?.atsScore || 0) }}>
                {r.analysis?.atsScore || "—"}%
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#475569" }}>
                <Calendar size={11} />
                {new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}