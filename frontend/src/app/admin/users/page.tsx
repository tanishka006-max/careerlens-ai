"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Shield, LogOut, ArrowLeft, Calendar, FileText } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) { router.push("/admin/login"); return; }

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r => r.json())
      .then(data => { setUsers(data.users || []); setLoading(false); })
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
          <Link href="/admin/resumes" style={{ padding: "8px 16px", borderRadius: "8px", textDecoration: "none", fontSize: "13px", color: "#94a3b8", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>Resumes</Link>
          <button onClick={logout} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "8px", fontSize: "13px", color: "#f87171", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", cursor: "pointer" }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </div>

      <div style={{ padding: "40px" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "6px" }}>All Users</h1>
          <p style={{ fontSize: "14px", color: "#64748b" }}>{users.length} registered users</p>
        </div>

        <div style={{ borderRadius: "18px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Table Header */}
          <div style={{
            display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr",
            padding: "14px 20px", background: "rgba(255,255,255,0.03)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            fontSize: "11px", color: "#475569", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
          }}>
            <span>Name</span>
            <span>Email</span>
            <span>Role</span>
            <span>Resumes</span>
            <span>Joined</span>
          </div>

          {users.map((user, idx) => {
            const resumeCount = user.resumes.length;
            return (
              <div key={user.id} style={{
                display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr 1fr",
                padding: "16px 20px", alignItems: "center",
                borderBottom: idx < users.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                background: idx % 2 === 0 ? "rgba(255,255,255,0.01)" : "transparent",
              }}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "white" }}>{user.name}</div>
                <div style={{ fontSize: "13px", color: "#64748b" }}>{user.email}</div>
                <div>
                  <span style={{
                    fontSize: "11px", padding: "3px 10px", borderRadius: "20px", fontWeight: 600,
                    background: user.role === "admin" ? "rgba(168,85,247,0.2)" : "rgba(255,255,255,0.06)",
                    color: user.role === "admin" ? "#c4b5fd" : "#94a3b8",
                  }}>{user.role}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#94a3b8" }}>
                  <FileText size={13} />
                  {user.resumes.length}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "12px", color: "#475569" }}>
                  <Calendar size={11} />
                  {new Date(user.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}