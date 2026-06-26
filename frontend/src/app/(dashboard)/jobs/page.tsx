"use client";
import { useState, useEffect } from "react";
import { Briefcase, MapPin, DollarSign, Clock, Bookmark, ExternalLink, Search, SlidersHorizontal } from "lucide-react";

const allJobs = [
  { id: 1, title: "Full Stack Developer", company: "Razorpay", logo: "R", location: "Bangalore, India", type: "Full-time", salary: "₹18-28 LPA", posted: "2 days ago", match: 94, skills: ["React", "Node.js", "TypeScript", "PostgreSQL"], color: "#3b82f6", roles: ["Full Stack Developer", "Software Engineer"] },
  { id: 2, title: "Frontend Engineer", company: "Swiggy", logo: "S", location: "Remote", type: "Full-time", salary: "₹15-22 LPA", posted: "5 days ago", match: 89, skills: ["React", "TypeScript", "Tailwind"], color: "#f97316", roles: ["Frontend Developer", "Frontend Engineer", "UI Developer"] },
  { id: 3, title: "Software Engineer II", company: "Freshworks", logo: "F", location: "Chennai, India", type: "Full-time", salary: "₹14-20 LPA", posted: "1 week ago", match: 86, skills: ["Node.js", "SQL", "REST APIs"], color: "#22c55e", roles: ["Software Engineer", "Full Stack Developer", "Backend Developer"] },
  { id: 4, title: "Full Stack Developer (React/Node)", company: "Zoho", logo: "Z", location: "Chennai, India", type: "Full-time", salary: "₹12-18 LPA", posted: "3 days ago", match: 91, skills: ["React", "Node.js", "MongoDB"], color: "#ef4444", roles: ["Full Stack Developer", "Software Engineer"] },
  { id: 5, title: "Junior Software Developer", company: "Postman", logo: "P", location: "Bangalore, India", type: "Full-time", salary: "₹10-16 LPA", posted: "1 day ago", match: 78, skills: ["JavaScript", "Python", "Git"], color: "#fb923c", roles: ["Junior Developer", "Junior Software Developer", "Software Developer"] },
  { id: 6, title: "Administrative Assistant", company: "Infosys BPM", logo: "I", location: "Pune, India", type: "Full-time", salary: "₹3-6 LPA", posted: "1 day ago", match: 88, skills: ["Microsoft Office", "Communication", "Data Entry"], color: "#8b5cf6", roles: ["Administrative Assistant", "Junior Administrative Assistant", "Office Assistant"] },
  { id: 7, title: "Data Entry Specialist", company: "TCS", logo: "T", location: "Mumbai, India", type: "Full-time", salary: "₹2.5-5 LPA", posted: "3 days ago", match: 82, skills: ["Microsoft Office", "Typing", "Excel"], color: "#06b6d4", roles: ["Administrative Assistant", "Junior Administrative Assistant", "Data Entry"] },
  { id: 8, title: "Office Coordinator", company: "Wipro", logo: "W", location: "Hyderabad, India", type: "Full-time", salary: "₹3-7 LPA", posted: "2 days ago", match: 79, skills: ["Communication", "Team Management", "MS Office"], color: "#10b981", roles: ["Administrative Assistant", "Junior Administrative Assistant", "Office Coordinator"] },
];

function matchColor(score: number) {
  if (score >= 90) return "#4ade80";
  if (score >= 80) return "#a855f7";
  return "#fbbf24";
}

export default function JobsPage() {
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [predictedRole, setPredictedRole] = useState<string>("");
  const [jobs, setJobs] = useState(allJobs);

  useEffect(() => {
    // Get predicted role from latest analysis
    const saved = localStorage.getItem("latestAnalysis");
    if (saved) {
      const analysis = JSON.parse(saved);
      const role = analysis.predictedRole || "";
      setPredictedRole(role);

      // Filter jobs based on predicted role
      if (role) {
        const filtered = allJobs.filter(job =>
          job.roles.some(r => r.toLowerCase().includes(role.toLowerCase()) ||
            role.toLowerCase().includes(r.toLowerCase()))
        );
        setJobs(filtered.length > 0 ? filtered : allJobs);
      }
    }
  }, []);

  const toggleSave = (id: number) => {
    setSaved(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const filtered = jobs.filter(j =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "40px", color: "#ECECF1" }}>
      <div style={{ marginBottom: "28px" }}>
        <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Matched for you</p>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>Job Recommendations</h1>
        <p style={{ fontSize: "14px", color: "#64748b" }}>
          Based on your resume skills and predicted role:{" "}
          <span style={{ color: "#a855f7", fontWeight: 600 }}>{predictedRole || "Upload resume to get personalized jobs"}</span>
        </p>
      </div>

      {/* Search */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <div style={{ flex: 1, position: "relative" }}>
          <Search size={16} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "#475569" }} />
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by job title or company..."
            style={{
              width: "100%", padding: "12px 16px 12px 44px", borderRadius: "12px",
              fontSize: "13px", color: "white", outline: "none", boxSizing: "border-box",
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            }}
          />
        </div>
        <button style={{
          display: "flex", alignItems: "center", gap: "8px", padding: "12px 18px",
          borderRadius: "12px", fontSize: "13px", fontWeight: 600, color: "#94a3b8",
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer",
        }}>
          <SlidersHorizontal size={14} /> Filters
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: "flex", gap: "24px", marginBottom: "20px", padding: "14px 20px", borderRadius: "14px", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.15)" }}>
        <div><span style={{ fontSize: "16px", fontWeight: 800, color: "white" }}>{filtered.length}</span> <span style={{ fontSize: "12px", color: "#64748b" }}>jobs found</span></div>
        <div><span style={{ fontSize: "16px", fontWeight: 800, color: "#4ade80" }}>{filtered.filter(j => j.match >= 90).length}</span> <span style={{ fontSize: "12px", color: "#64748b" }}>excellent matches</span></div>
        <div><span style={{ fontSize: "16px", fontWeight: 800, color: "#a855f7" }}>{saved.length}</span> <span style={{ fontSize: "12px", color: "#64748b" }}>saved</span></div>
      </div>

      {/* Job List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {filtered.map((job) => (
          <div key={job.id} style={{
            borderRadius: "16px", padding: "20px",
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(139,92,246,0.25)"; e.currentTarget.style.background = "rgba(139,92,246,0.03)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
              <div style={{
                width: "48px", height: "48px", borderRadius: "12px", flexShrink: 0,
                background: `${job.color}20`, border: `1px solid ${job.color}35`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: "18px", fontWeight: 800, color: job.color,
              }}>{job.logo}</div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "6px" }}>
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 700, color: "white", marginBottom: "2px" }}>{job.title}</div>
                    <div style={{ fontSize: "13px", color: "#94a3b8" }}>{job.company}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: "18px", fontWeight: 800, color: matchColor(job.match) }}>{job.match}%</div>
                    <div style={{ fontSize: "10px", color: "#475569" }}>match</div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: "12px", color: "#64748b", marginBottom: "12px", flexWrap: "wrap" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><MapPin size={11} /> {job.location}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Briefcase size={11} /> {job.type}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><DollarSign size={11} /> {job.salary}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Clock size={11} /> {job.posted}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {job.skills.map(s => (
                      <span key={s} style={{
                        fontSize: "11px", padding: "3px 9px", borderRadius: "6px", fontWeight: 500,
                        background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)", color: "#c4b5fd",
                      }}>{s}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    <button onClick={() => toggleSave(job.id)} style={{
                      width: "34px", height: "34px", borderRadius: "9px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      background: saved.includes(job.id) ? "rgba(168,85,247,0.15)" : "rgba(255,255,255,0.04)",
                      border: `1px solid ${saved.includes(job.id) ? "rgba(168,85,247,0.3)" : "rgba(255,255,255,0.08)"}`,
                      cursor: "pointer",
                    }}>
                      <Bookmark size={14} color={saved.includes(job.id) ? "#a855f7" : "#64748b"} fill={saved.includes(job.id) ? "#a855f7" : "none"} />
                    </button>
                    <button style={{
                      display: "flex", alignItems: "center", gap: "6px",
                      padding: "8px 16px", borderRadius: "9px", fontSize: "12px", fontWeight: 600,
                      color: "white", border: "none", cursor: "pointer",
                      background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    }}>
                      Apply <ExternalLink size={12} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}