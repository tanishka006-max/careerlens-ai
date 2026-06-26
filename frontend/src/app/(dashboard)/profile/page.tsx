"use client";
import { useState } from "react";
import { User, Mail, Lock, Camera, Check, Bell, Shield, Trash2 } from "lucide-react";

export default function ProfilePage() {
  const [name, setName] = useState("Tanishka Sharma");
  const [email, setEmail] = useState("tanishka@example.com");
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<"general" | "security" | "notifications">("general");

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: "general", label: "General", icon: <User size={15} /> },
    { key: "security", label: "Security", icon: <Shield size={15} /> },
    { key: "notifications", label: "Notifications", icon: <Bell size={15} /> },
  ];

  return (
    <div style={{ padding: "40px", color: "#ECECF1", maxWidth: "720px" }}>
      <div style={{ marginBottom: "32px" }}>
        <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Account</p>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>Profile & Settings</h1>
        <p style={{ fontSize: "14px", color: "#64748b" }}>Manage your account information and preferences.</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "6px", marginBottom: "28px", background: "rgba(255,255,255,0.03)", padding: "4px", borderRadius: "12px", width: "fit-content" }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key as any)} style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "8px 16px", borderRadius: "9px", fontSize: "13px", fontWeight: 600,
            border: "none", cursor: "pointer", transition: "all 0.15s",
            background: activeTab === t.key ? "linear-gradient(135deg, #7c3aed, #a855f7)" : "transparent",
            color: activeTab === t.key ? "white" : "#64748b",
          }}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {activeTab === "general" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Avatar */}
          <div style={{
            borderRadius: "16px", padding: "24px",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
            display: "flex", alignItems: "center", gap: "20px",
          }}>
            <div style={{ position: "relative" }}>
              <div style={{
                width: "72px", height: "72px", borderRadius: "50%",
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "26px", fontWeight: 800, color: "white",
              }}>
                {name.split(" ").map(n => n[0]).join("")}
              </div>
              <button style={{
                position: "absolute", bottom: "-2px", right: "-2px",
                width: "26px", height: "26px", borderRadius: "50%",
                background: "#1e293b", border: "2px solid #080B14",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", color: "#a855f7",
              }}>
                <Camera size={12} />
              </button>
            </div>
            <div>
              <div style={{ fontSize: "16px", fontWeight: 700, color: "white", marginBottom: "2px" }}>{name}</div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>{email}</div>
            </div>
          </div>

          {/* Form */}
          <div style={{ borderRadius: "16px", padding: "24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "#94a3b8" }}>Full name</label>
                <div style={{ position: "relative" }}>
                  <User size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
                  <input value={name} onChange={e => setName(e.target.value)} style={{
                    width: "100%", padding: "12px 14px 12px 40px", borderRadius: "12px",
                    fontSize: "14px", color: "white", outline: "none", boxSizing: "border-box",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  }} />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "#94a3b8" }}>Email address</label>
                <div style={{ position: "relative" }}>
                  <Mail size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
                  <input value={email} onChange={e => setEmail(e.target.value)} style={{
                    width: "100%", padding: "12px 14px 12px 40px", borderRadius: "12px",
                    fontSize: "14px", color: "white", outline: "none", boxSizing: "border-box",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  }} />
                </div>
              </div>

              <button onClick={handleSave} style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                padding: "12px", borderRadius: "12px", fontSize: "14px", fontWeight: 600,
                color: "white", border: "none", cursor: "pointer", marginTop: "4px",
                background: saved ? "#22c55e" : "linear-gradient(135deg, #7c3aed, #a855f7)",
                transition: "all 0.2s",
              }}>
                {saved ? <><Check size={15} /> Saved!</> : "Save Changes"}
              </button>
            </div>
          </div>

          {/* Danger zone */}
          <div style={{ borderRadius: "16px", padding: "24px", background: "rgba(248,113,113,0.04)", border: "1px solid rgba(248,113,113,0.15)" }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#f87171", marginBottom: "12px" }}>Danger Zone</div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: "13px", color: "white", fontWeight: 500, marginBottom: "2px" }}>Delete account</div>
                <div style={{ fontSize: "12px", color: "#64748b" }}>This will permanently remove all your data.</div>
              </div>
              <button style={{
                display: "flex", alignItems: "center", gap: "6px",
                padding: "8px 14px", borderRadius: "9px", fontSize: "12px", fontWeight: 600,
                color: "#f87171", background: "rgba(248,113,113,0.1)",
                border: "1px solid rgba(248,113,113,0.25)", cursor: "pointer",
              }}>
                <Trash2 size={13} /> Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "security" && (
        <div style={{ borderRadius: "16px", padding: "24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "white", marginBottom: "18px" }}>Change Password</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {["Current password", "New password", "Confirm new password"].map((label) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label style={{ fontSize: "12px", fontWeight: 500, color: "#94a3b8" }}>{label}</label>
                <div style={{ position: "relative" }}>
                  <Lock size={15} style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
                  <input type="password" placeholder="••••••••" style={{
                    width: "100%", padding: "12px 14px 12px 40px", borderRadius: "12px",
                    fontSize: "14px", color: "white", outline: "none", boxSizing: "border-box",
                    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  }} />
                </div>
              </div>
            ))}
            <button style={{
              padding: "12px", borderRadius: "12px", fontSize: "14px", fontWeight: 600,
              color: "white", border: "none", cursor: "pointer", marginTop: "4px",
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            }}>
              Update Password
            </button>
          </div>
        </div>
      )}

      {activeTab === "notifications" && (
        <div style={{ borderRadius: "16px", padding: "24px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "white", marginBottom: "18px" }}>Notification Preferences</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            {[
              { label: "New job recommendations", desc: "Get notified when new matching jobs are found" },
              { label: "Roadmap reminders", desc: "Weekly reminders for your skill roadmap" },
              { label: "Resume analysis updates", desc: "Notify when analysis is complete" },
            ].map((item, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 0", borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div>
                  <div style={{ fontSize: "13px", color: "white", fontWeight: 500, marginBottom: "2px" }}>{item.label}</div>
                  <div style={{ fontSize: "12px", color: "#64748b" }}>{item.desc}</div>
                </div>
                <Toggle />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <button onClick={() => setOn(!on)} style={{
      width: "40px", height: "22px", borderRadius: "11px", border: "none", cursor: "pointer",
      background: on ? "linear-gradient(135deg, #7c3aed, #a855f7)" : "rgba(255,255,255,0.1)",
      position: "relative", transition: "background 0.2s", flexShrink: 0,
    }}>
      <div style={{
        width: "16px", height: "16px", borderRadius: "50%", background: "white",
        position: "absolute", top: "3px", left: on ? "21px" : "3px",
        transition: "left 0.2s",
      }} />
    </button>
  );
}