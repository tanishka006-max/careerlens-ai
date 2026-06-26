"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ArrowRight, User, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
  if (form.password !== form.confirm) { setError("Passwords do not match."); return; }
  if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
  setLoading(true);

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Registration failed");
      setLoading(false);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    router.push("/dashboard");
  } catch (err) {
    setError("Could not connect to server. Is the backend running?");
  } finally {
    setLoading(false);
  }
};

  const fields = [
    { key: "name", label: "Full name", type: "text", placeholder: "Tanishka Sharma", icon: <User size={14} /> },
    { key: "email", label: "Email address", type: "email", placeholder: "you@example.com", icon: <Mail size={14} /> },
    { key: "password", label: "Password", type: showPass ? "text" : "password", placeholder: "Min. 6 characters", icon: <Lock size={14} /> },
    { key: "confirm", label: "Confirm password", type: showPass ? "text" : "password", placeholder: "Repeat password", icon: <Lock size={14} /> },
  ];

  return (
    <main style={{ minHeight: "100vh", background: "#080B14", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{
        position: "fixed", top: "30%", left: "50%", transform: "translate(-50%,-50%)",
        width: "500px", height: "500px", borderRadius: "50%", pointerEvents: "none",
        background: "radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)",
      }} />

      <div style={{ position: "relative", width: "100%", maxWidth: "440px" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", textDecoration: "none", marginBottom: "16px" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg, #7c3aed, #a855f7)" }} />
            <span style={{ fontSize: "16px", fontWeight: 700, color: "white" }}>Career<span style={{ color: "#a855f7" }}>Lens</span></span>
          </Link>
          <h1 style={{ fontSize: "24px", fontWeight: 800, color: "white", marginBottom: "6px", letterSpacing: "-0.02em" }}>Create your account</h1>
          <p style={{ fontSize: "13px", color: "#64748b" }}>Start your career transformation today</p>
        </div>

        <div style={{
          borderRadius: "20px", padding: "32px",
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
        }}>
          <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {fields.map((f) => (
              <div key={f.key} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "#94a3b8" }}>{f.label}</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={f.type}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    required
                    style={{
                      width: "100%", padding: "12px 16px", borderRadius: "12px",
                      fontSize: "14px", color: "white", outline: "none", boxSizing: "border-box",
                      background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                      transition: "border-color 0.2s",
                    }}
                    onFocus={e => (e.target.style.borderColor = "rgba(139,92,246,0.6)")}
                    onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
                  />
                  {(f.key === "password") && (
                    <button type="button" onClick={() => setShowPass(!showPass)} style={{
                      position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none", cursor: "pointer", color: "#475569", padding: 0,
                    }}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {error && <p style={{ fontSize: "13px", color: "#f87171", margin: 0 }}>{error}</p>}

            <button type="submit" disabled={loading} style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              padding: "14px", borderRadius: "12px", fontSize: "14px", fontWeight: 600,
              color: "white", border: "none", cursor: loading ? "not-allowed" : "pointer",
              background: loading ? "rgba(124,58,237,0.4)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
              boxShadow: loading ? "none" : "0 8px 24px rgba(124,58,237,0.3)",
              transition: "all 0.2s", marginTop: "4px",
            }}>
              {loading
                ? <div style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                : <><span>Create account</span><ArrowRight size={15} /></>
              }
            </button>
          </form>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "20px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
            <span style={{ fontSize: "12px", color: "#334155" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
          </div>

          <p style={{ textAlign: "center", fontSize: "13px", color: "#475569" }}>
            Already have an account?{" "}
            <Link href="/login" style={{ fontWeight: 600, color: "#a855f7", textDecoration: "none" }}>Sign in</Link>
          </p>
        </div>
      </div>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input::placeholder { color: #334155; }
      `}</style>
    </main>
  );
}
