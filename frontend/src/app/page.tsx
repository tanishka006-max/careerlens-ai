"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText, Brain, Map, MessageCircle } from "lucide-react";

export default function LandingPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    let animId: number;

    function drawBlob(cx: number, cy: number, r: number, color: string, speed: number, offset: number) {
      ctx!.beginPath();
      for (let a = 0; a < Math.PI * 2; a += 0.01) {
        const noise =
          Math.sin(a * 3 + t * speed + offset) * 30 +
          Math.sin(a * 5 - t * speed * 0.7 + offset) * 20 +
          Math.cos(a * 7 + t * speed * 0.5) * 10;
        const rad = r + noise;
        const x = cx + Math.cos(a) * rad;
        const y = cy + Math.sin(a) * rad;
        a === 0 ? ctx!.moveTo(x, y) : ctx!.lineTo(x, y);
      }
      ctx!.closePath();
      const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, r + 60);
      grad.addColorStop(0, color.replace(")", ", 0.13)").replace("rgb", "rgba"));
      grad.addColorStop(1, color.replace(")", ", 0)").replace("rgb", "rgba"));
      ctx!.fillStyle = grad;
      ctx!.fill();
    }

    function animate() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      t += 0.008;
      drawBlob(canvas!.width * 0.25, canvas!.height * 0.35, 200, "rgb(139, 92, 246)", 0.8, 0);
      drawBlob(canvas!.width * 0.75, canvas!.height * 0.4, 180, "rgb(168, 85, 247)", 0.6, 2);
      drawBlob(canvas!.width * 0.5, canvas!.height * 0.7, 160, "rgb(109, 40, 217)", 1.0, 4);
      animId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <main style={{ minHeight: "100vh", background: "#080B14", color: "#ECECF1", overflowX: "hidden" }}>
      <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 32px", height: "56px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        backdropFilter: "blur(24px)",
        background: "rgba(8,11,20,0.8)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "linear-gradient(135deg, #7c3aed, #a855f7)" }} />
          <span style={{ fontWeight: 700, fontSize: "15px", color: "white" }}>
            Career<span style={{ color: "#a855f7" }}>Lens</span>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link href="/login" style={{ fontSize: "13px", color: "#64748b", textDecoration: "none" }}>Sign in</Link>
          <Link href="/register" style={{
            fontSize: "13px", fontWeight: 600, padding: "8px 16px", borderRadius: "10px",
            background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.35)",
            color: "#c4b5fd", textDecoration: "none",
          }}>Get started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{
        position: "relative", zIndex: 10, minHeight: "100vh",
        display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", padding: "80px 24px 40px", textAlign: "center",
      }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "8px", marginBottom: "28px",
          opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s ease",
        }}>
          <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#a855f7" }} />
          <span style={{ fontSize: "11px", fontWeight: 600, color: "#a855f7", letterSpacing: "0.14em" }}>
            AI-POWERED CAREER INTELLIGENCE
          </span>
        </div>

        <h1 style={{
          fontSize: "clamp(44px, 7.5vw, 84px)", fontWeight: 800,
          lineHeight: 1.0, letterSpacing: "-0.04em",
          opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.7s ease 0.08s", maxWidth: "860px",
        }}>
          <span style={{ color: "#F1F5F9" }}>Your Career,</span>
          <br />
          <span style={{
            background: "linear-gradient(90deg, #818cf8 0%, #a855f7 40%, #c084fc 70%, #e879f9 100%)",
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "shimmer 4s linear infinite",
          }}>Analyzed.</span>
          <br />
          <span style={{ color: "#334155", fontSize: "clamp(28px, 4.5vw, 52px)", fontWeight: 300 }}>
            Perfected. Launched.
          </span>
        </h1>

        <p style={{
          marginTop: "20px", fontSize: "15px", lineHeight: 1.7,
          maxWidth: "440px", color: "#64748b",
          opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s ease 0.16s",
        }}>
          Upload your resume and get ATS scoring, skill gap analysis,
          a personalized roadmap, and an AI career mentor — instantly.
        </p>

        <div style={{
          display: "flex", gap: "12px", marginTop: "36px",
          opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(16px)",
          transition: "all 0.7s ease 0.24s",
        }}>
          <Link href="/register" style={{
            display: "flex", alignItems: "center", gap: "8px",
            fontSize: "14px", fontWeight: 600, padding: "14px 24px",
            borderRadius: "12px", color: "white", textDecoration: "none",
            background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
            boxShadow: "0 0 0 1px rgba(124,58,237,0.5), 0 8px 32px rgba(124,58,237,0.3)",
          }}>
            Analyze my resume <ArrowRight size={15} />
          </Link>
          <Link href="/login" style={{
            fontSize: "14px", fontWeight: 500, padding: "14px 24px",
            borderRadius: "12px", color: "#94a3b8", textDecoration: "none",
            border: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(255,255,255,0.03)",
          }}>
            Sign in
          </Link>
        </div>

        {/* Stats */}
        <div style={{
          display: "flex", gap: "48px", marginTop: "52px",
          opacity: isLoaded ? 1 : 0, transition: "all 0.7s ease 0.32s",
        }}>
          {[
            { v: "98%", l: "ATS Accuracy" },
            { v: "10k+", l: "Resumes Analyzed" },
            { v: "3 min", l: "Full Analysis" },
          ].map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "22px", fontWeight: 800, color: "white" }}>{s.v}</div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "2px", letterSpacing: "0.05em" }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* 3D Dashboard Preview */}
        <div style={{
          position: "relative", marginTop: "64px", width: "100%", maxWidth: "700px",
          perspective: "1200px",
          opacity: isLoaded ? 1 : 0, transform: isLoaded ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s ease 0.4s",
        }}>
          <div style={{
            transform: "rotateX(16deg) rotateY(-2deg)",
            transformStyle: "preserve-3d",
            animation: "tiltFloat 6s ease-in-out infinite alternate",
            borderRadius: "20px",
            background: "linear-gradient(145deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
            border: "1px solid rgba(139,92,246,0.2)",
            backdropFilter: "blur(40px)",
            boxShadow: "0 80px 160px rgba(0,0,0,0.6), 0 0 0 1px rgba(139,92,246,0.1), inset 0 1px 0 rgba(255,255,255,0.08)",
            padding: "24px",
          }}>
            <div style={{ position: "absolute", top: 0, left: "32px", right: "32px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)" }} />

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <div>
                <div style={{ fontSize: "11px", color: "#475569", marginBottom: "4px" }}>Resume Analysis</div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "white" }}>Tanishka_Resume.pdf</div>
              </div>
              <div style={{
                display: "flex", alignItems: "center", gap: "6px", padding: "6px 14px",
                borderRadius: "20px", fontSize: "12px", fontWeight: 600,
                background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", color: "#c4b5fd",
              }}>✓ Analyzed</div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "12px" }}>
              {[
                { label: "ATS Score", val: 92, color: "#8b5cf6" },
                { label: "Impact", val: 78, color: "#a855f7" },
                { label: "Keywords", val: 85, color: "#c084fc" },
              ].map((s) => (
                <div key={s.label} style={{
                  borderRadius: "14px", padding: "16px",
                  background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)",
                }}>
                  <div style={{ fontSize: "24px", fontWeight: 900, color: s.color, marginBottom: "4px" }}>{s.val}%</div>
                  <div style={{ fontSize: "11px", color: "#475569" }}>{s.label}</div>
                  <div style={{ marginTop: "8px", height: "3px", borderRadius: "2px", background: "rgba(255,255,255,0.06)" }}>
                    <div style={{ width: `${s.val}%`, height: "3px", borderRadius: "2px", background: s.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div style={{ borderRadius: "14px", padding: "16px", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)" }}>
                <div style={{ fontSize: "11px", color: "#475569", marginBottom: "10px" }}>Top Skills</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {["React", "TypeScript", "Node.js", "Python", "SQL"].map((sk) => (
                    <span key={sk} style={{
                      fontSize: "11px", padding: "3px 8px", borderRadius: "6px", fontWeight: 500,
                      background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)", color: "#c4b5fd",
                    }}>{sk}</span>
                  ))}
                </div>
              </div>
              <div style={{ borderRadius: "14px", padding: "16px", background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)" }}>
                <div style={{ fontSize: "11px", color: "#475569", marginBottom: "8px" }}>Predicted Role</div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "white", marginBottom: "6px" }}>Full Stack Developer</div>
                <div style={{ fontSize: "12px", color: "#a855f7" }}>↑ 94% match confidence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ position: "relative", zIndex: 10, padding: "96px 24px" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ marginBottom: "56px" }}>
            <p style={{ fontSize: "11px", fontWeight: 700, color: "#8b5cf6", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>Platform</p>
            <h2 style={{ fontSize: "32px", fontWeight: 800, color: "#F1F5F9", letterSpacing: "-0.02em" }}>Four tools. One career.</h2>
          </div>
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr",
            gap: "1px", background: "rgba(139,92,246,0.1)",
            borderRadius: "20px", overflow: "hidden",
          }}>
            {[
              { icon: <FileText size={18} />, num: "01", title: "Resume Analysis", desc: "ATS compatibility scan. Keyword density. Formatting audit. Impact scoring.", color: "#8b5cf6" },
              { icon: <Brain size={18} />, num: "02", title: "Role Prediction", desc: "AI maps your experience to real job titles and tells you your strongest match.", color: "#a855f7" },
              { icon: <Map size={18} />, num: "03", title: "Skill Roadmap", desc: "A week-by-week plan to close gaps and reach your target role faster.", color: "#c084fc" },
              { icon: <MessageCircle size={18} />, num: "04", title: "Career Mentor", desc: "Chat with an AI that has read your resume and knows your goals.", color: "#7c3aed" },
            ].map((f, i) => (
              <div key={i} style={{
                padding: "32px", background: "rgba(8,11,20,0.97)",
                transition: "background 0.2s", cursor: "default",
              }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(139,92,246,0.06)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(8,11,20,0.97)")}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "20px" }}>
                  <div style={{
                    padding: "8px", borderRadius: "10px", color: f.color,
                    background: `${f.color}18`, border: `1px solid ${f.color}30`,
                  }}>{f.icon}</div>
                  <span style={{ fontSize: "12px", fontFamily: "monospace", color: "#1e1b4b" }}>{f.num}</span>
                </div>
                <h3 style={{ fontWeight: 600, fontSize: "14px", color: "white", marginBottom: "8px" }}>{f.title}</h3>
                <p style={{ fontSize: "13px", color: "#475569", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ position: "relative", zIndex: 10, padding: "80px 24px", borderTop: "1px solid rgba(139,92,246,0.08)", borderBottom: "1px solid rgba(139,92,246,0.08)" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontSize: "11px", fontWeight: 700, color: "#8b5cf6", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "10px" }}>Process</p>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#F1F5F9", marginBottom: "52px", letterSpacing: "-0.02em" }}>How CareerLens works</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "32px" }}>
            {[
              { n: "01", title: "Upload Resume", desc: "Drop your PDF. We extract and parse everything in seconds." },
              { n: "02", title: "AI Analyzes", desc: "Scores ATS compatibility, finds gaps, predicts your best roles." },
              { n: "03", title: "Get Your Path", desc: "Roadmap, courses, and your personal AI career mentor." },
            ].map((s) => (
              <div key={s.n}>
                <div style={{
                  fontSize: "52px", fontWeight: 900, marginBottom: "12px",
                  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", opacity: 0.3,
                }}>{s.n}</div>
                <h3 style={{ fontWeight: 600, fontSize: "14px", color: "white", marginBottom: "8px" }}>{s.title}</h3>
                <p style={{ fontSize: "13px", color: "#475569", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", zIndex: 10, padding: "96px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: "36px", fontWeight: 900, color: "white", letterSpacing: "-0.03em", marginBottom: "12px" }}>
          Your resume.{" "}
          <span style={{
            background: "linear-gradient(135deg, #818cf8, #a855f7)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>Upgraded.</span>
        </h2>
        <p style={{ fontSize: "14px", color: "#475569", marginBottom: "28px" }}>Takes 3 minutes. Free to start.</p>
        <Link href="/register" style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          fontSize: "14px", fontWeight: 600, padding: "14px 28px",
          borderRadius: "12px", color: "white", textDecoration: "none",
          background: "linear-gradient(135deg, #7c3aed, #a855f7)",
          boxShadow: "0 0 0 1px rgba(124,58,237,0.4), 0 20px 60px rgba(124,58,237,0.25)",
        }}>
          Start free <ArrowRight size={15} />
        </Link>
      </section>

      {/* Footer */}
      <footer style={{
        position: "relative", zIndex: 10, padding: "24px",
        textAlign: "center", fontSize: "12px", color: "#1e1b4b",
        borderTop: "1px solid rgba(139,92,246,0.08)",
      }}>
        © 2025 CareerLens AI. Built to launch careers.
      </footer>

      {/* Hidden Admin Link */}
      <a
        href="/admin/login"
        style={{
          position: "fixed", bottom: "12px", right: "16px", zIndex: 100,
          fontSize: "11px", color: "rgba(255,255,255,0.08)",
          textDecoration: "none", letterSpacing: "0.05em",
          transition: "color 0.3s",
        }}
        onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.4)"}
        onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.08)"}
      >
        ·
      </a>

      <style>{`
        @keyframes shimmer { 0% { background-position: 0% center; } 100% { background-position: 200% center; } }
        @keyframes tiltFloat {
          0% { transform: rotateX(16deg) rotateY(-2deg) translateY(0px); }
          100% { transform: rotateX(12deg) rotateY(2deg) translateY(-14px); }
        }
      `}</style>
    </main>
  );
}