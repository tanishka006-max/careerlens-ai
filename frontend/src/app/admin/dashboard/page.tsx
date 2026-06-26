"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Users, FileText, TrendingUp, Upload, Shield, LogOut } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) { router.push("/admin/login"); return; }
    
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => { setStats(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [router]);

  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    router.push("/admin/login");
  };

  if (loading) return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
      Loading...
    </div>
  );

  const statCards = [
    { label: "Total Users", value: stats?.totalUsers || 0, icon: <Users size={20} />, color: "#3b82f6" },
    { label: "Total Resumes", value: stats?.totalResumes || 0, icon: <FileText size={20} />, color: "#a855f7" },
    { label: "Avg ATS Score", value: `${stats?.avgScore || 0}%`, icon: <TrendingUp size={20} />, color: "#4ade80" },
    { label: "Uploads (7 days)", value: stats?.recentUploads || 0, icon: <Upload size={20} />, color: "#fbbf24" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#ECECF1" }}>
      {/* Navbar */}
      <div style={{
        padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Shield size={20} color="#a855f7" />
          <span style={{ fontWeight: 700, color: "white", fontSize: "16px" }}>Admin Panel</span>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <Link href="/admin/users" style={{ padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#94a3b8", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>Users</Link>
          <Link href="/admin/resumes" style={{ padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#94a3b8", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>Resumes</Link>
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "8px", fontSize: "13px", color: "#f87171", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", cursor: "pointer" }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div style={{ padding: "40px" }}>
        <h1 style={{ fontSize: "26px", fontWeight: 800, color: "white", marginBottom: "8px" }}>Dashboard Overview</h1>
        <p style={{ fontSize: "14px", color: "#64748b", marginBottom: "32px" }}>ResumeAI platform stats at a glance</p>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "40px" }}>
          {statCards.map((s, i) => (
            <div key={i} style={{
              padding: "24px", borderRadius: "18px",
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "12px", marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center", background: `${s.color}18`, color: s.color }}>
                {s.icon}
              </div>
              <div style={{ fontSize: "28px", fontWeight: 800, color: "white", marginBottom: "4px" }}>{s.value}</div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <Link href="/admin/users" style={{
            padding: "28px", borderRadius: "18px", textDecoration: "none",
            background: "rgba(59,130,246,0.06)", border: "1px solid rgba(59,130,246,0.15)",
            display: "block",
          }}>
            <Users size={24} color="#3b82f6" style={{ marginBottom: "12px" }} />
            <div style={{ fontSize: "16px", fontWeight: 700, color: "white", marginBottom: "4px" }}>Manage Users</div>
            <div style={{ fontSize: "13px", color: "#64748b" }}>View all registered users and their resume stats</div>
          </Link>
          <Link href="/admin/resumes" style={{
            padding: "28px", borderRadius: "18px", textDecoration: "none",
            background: "rgba(168,85,247,0.06)", border: "1px solid rgba(168,85,247,0.15)",
            display: "block",
          }}>
            <FileText size={24} color="#a855f7" style={{ marginBottom: "12px" }} />
            <div style={{ fontSize: "16px", fontWeight: 700, color: "white", marginBottom: "4px" }}>All Resumes</div>
            <div style={{ fontSize: "13px", color: "#64748b" }}>Browse every uploaded resume with ATS scores</div>
          </Link>
        </div>
      </div>
    </div>
  );
}