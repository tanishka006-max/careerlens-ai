"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Upload, BarChart2, Map, MessageCircle, LogOut, Sparkles, User, FolderClock, Briefcase } from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: <LayoutDashboard size={17} />, label: "Dashboard" },
  { href: "/upload", icon: <Upload size={17} />, label: "Upload" },
  { href: "/analysis", icon: <BarChart2 size={17} />, label: "Analysis" },
  { href: "/roadmap", icon: <Map size={17} />, label: "Roadmap" },
  { href: "/chat", icon: <MessageCircle size={17} />, label: "Mentor" },
  { href: "/history", icon: <FolderClock size={17} />, label: "History" },
  { href: "/jobs", icon: <Briefcase size={17} />, label: "Jobs" },
  { href: "/profile", icon: <User size={17} />, label: "Profile" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#080B14" }}>
      {/* Sidebar */}
      <aside style={{
        width: "220px", flexShrink: 0, position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 40,
        background: "rgba(8,11,20,0.95)", borderRight: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)", display: "flex", flexDirection: "column", padding: "24px 16px",
      }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "36px", padding: "0 8px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Sparkles size={14} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: "15px", color: "white" }}>
            Career<span style={{ color: "#a855f7" }}>Lens</span>
          </span>
        </div>

        {/* Nav */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "10px 12px", borderRadius: "10px", textDecoration: "none",
                fontSize: "13px", fontWeight: active ? 600 : 400,
                color: active ? "white" : "#64748b",
                background: active ? "rgba(139,92,246,0.15)" : "transparent",
                border: active ? "1px solid rgba(139,92,246,0.2)" : "1px solid transparent",
                transition: "all 0.15s",
              }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#94a3b8"; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#64748b"; }}
              >
                <span style={{ color: active ? "#a855f7" : "inherit" }}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <button onClick={() => router.push("/login")} style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "10px 12px", borderRadius: "10px",
          fontSize: "13px", color: "#475569", background: "none",
          border: "none", cursor: "pointer", width: "100%", transition: "color 0.15s",
        }}
          onMouseEnter={e => (e.currentTarget.style.color = "#f87171")}
          onMouseLeave={e => (e.currentTarget.style.color = "#475569")}
        >
          <LogOut size={17} /> Logout
        </button>
      </aside>

      {/* Main */}
      <main style={{ marginLeft: "220px", flex: 1, minHeight: "100vh" }}>
        {children}
      </main>
    </div>
  );
}
