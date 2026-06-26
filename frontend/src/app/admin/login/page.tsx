"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shield, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    setLoading(true); setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Login failed"); return; }
      if (data.user.role !== "admin") { setError("Admin access only!"); return; }
      
      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.user));
      router.push("/admin/dashboard");
    } catch {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #0f0c29, #1a0533, #0f0c29)",
    }}>
      <div style={{
        width: "100%", maxWidth: "400px", padding: "40px",
        borderRadius: "24px", background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
      }}>
        {/* Icon */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div style={{
            width: "64px", height: "64px", borderRadius: "18px", margin: "0 auto 16px",
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Shield size={28} color="white" />
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 800, color: "white", marginBottom: "6px" }}>Admin Portal</h1>
          <p style={{ fontSize: "13px", color: "#64748b" }}>ResumeAI Dashboard</p>
        </div>

        {error && (
          <div style={{
            padding: "12px 16px", borderRadius: "12px", marginBottom: "20px",
            background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)",
            fontSize: "13px", color: "#f87171",
          }}>{error}</div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <input
            type="email" placeholder="Admin Email" value={email}
            onChange={e => setEmail(e.target.value)}
            style={{
              padding: "14px 16px", borderRadius: "12px", fontSize: "14px",
              color: "white", outline: "none", background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          />
          <div style={{ position: "relative" }}>
            <input
              type={showPass ? "text" : "password"} placeholder="Password" value={password}
              onChange={e => setPassword(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleLogin()}
              style={{
                width: "100%", padding: "14px 44px 14px 16px", borderRadius: "12px",
                fontSize: "14px", color: "white", outline: "none", boxSizing: "border-box",
                background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
              }}
            />
            <button onClick={() => setShowPass(!showPass)} style={{
              position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer", color: "#64748b",
            }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <button onClick={handleLogin} disabled={loading} style={{
            padding: "14px", borderRadius: "12px", fontSize: "14px", fontWeight: 700,
            color: "white", border: "none", cursor: loading ? "not-allowed" : "pointer",
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            opacity: loading ? 0.7 : 1, marginTop: "8px",
          }}>
            {loading ? "Logging in..." : "Login as Admin"}
          </button>
        </div>
      </div>
    </div>
  );
}