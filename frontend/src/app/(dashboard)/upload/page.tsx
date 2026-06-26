"use client";
import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, CheckCircle, X, ArrowRight } from "lucide-react";

const ALLOWED_MIME = "application/pdf";
const ALLOWED_EXT = ".pdf";
const MAX_SIZE_MB = 5;

function validateFile(f: File): string | null {
  if (f.type !== ALLOWED_MIME && !f.name.toLowerCase().endsWith(ALLOWED_EXT)) {
    return "Only PDF files are allowed. Please upload your resume in PDF format.";
  }
  if (f.size > MAX_SIZE_MB * 1024 * 1024) {
    return `File is too large. Maximum allowed size is ${MAX_SIZE_MB}MB.`;
  }
  return null;
}

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [jobDesc, setJobDesc] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (!f) return;
    const validationError = validateFile(f);
    if (validationError) {
      setError(validationError);
      setFile(null);
    } else {
      setFile(f);
      setError("");
    }
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const validationError = validateFile(f);
    if (validationError) {
      setError(validationError);
      setFile(null);
      // Reset input so same file can be re-selected after error
      e.target.value = "";
    } else {
      setFile(f);
      setError("");
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    // Re-validate before sending
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setUploading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      if (!token) { router.push("/login"); return; }

      const formData = new FormData();
      formData.append("resume", file);
      if (jobDesc.trim()) formData.append("jobDescription", jobDesc);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/resume/upload`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Analysis failed. Please try again.");
        setUploading(false);
        return;
      }

      localStorage.setItem("latestAnalysis", JSON.stringify(data.analysis));
      router.push("/analysis");
    } catch (err) {
      setError("Could not connect to server. Is the backend running?");
      setUploading(false);
    }
  };

  return (
    <div style={{ padding: "40px", color: "#ECECF1", maxWidth: "680px" }}>
      <div style={{ marginBottom: "36px" }}>
        <p style={{ fontSize: "12px", color: "#8b5cf6", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Step 1 of 1</p>
        <h1 style={{ fontSize: "28px", fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginBottom: "6px" }}>Upload Your Resume</h1>
        <p style={{ fontSize: "14px", color: "#64748b" }}>We&apos;ll analyze it with AI and give you instant feedback.</p>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => !file && document.getElementById("fileInput")?.click()}
        style={{
          borderRadius: "20px", padding: "48px 32px",
          border: `2px dashed ${isDragging ? "rgba(168,85,247,0.6)" : file ? "rgba(139,92,246,0.4)" : "rgba(255,255,255,0.1)"}`,
          background: isDragging ? "rgba(139,92,246,0.08)" : file ? "rgba(139,92,246,0.05)" : "rgba(255,255,255,0.02)",
          textAlign: "center", cursor: file ? "default" : "pointer",
          transition: "all 0.2s", marginBottom: "20px",
        }}>
        {/* Only PDF accepted */}
        <input id="fileInput" type="file" accept=".pdf,application/pdf" onChange={handleFile} style={{ display: "none" }} />

        {file ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <CheckCircle size={40} color="#a855f7" />
            <div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "white", marginBottom: "4px" }}>{file.name}</div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>{(file.size / 1024).toFixed(1)} KB • PDF</div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setFile(null); setError(""); }} style={{
              display: "flex", alignItems: "center", gap: "6px", padding: "6px 14px",
              borderRadius: "8px", fontSize: "12px", color: "#f87171",
              background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)", cursor: "pointer",
            }}>
              <X size={12} /> Remove
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "56px", height: "56px", borderRadius: "14px",
              background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.25)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Upload size={24} color="#a855f7" />
            </div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 600, color: "white", marginBottom: "4px" }}>Drop your resume here</div>
              <div style={{ fontSize: "13px", color: "#64748b" }}>or <span style={{ color: "#a855f7", fontWeight: 600 }}>browse files</span> · PDF only</div>
            </div>
          </div>
        )}
      </div>

      {/* Job description */}
      <div style={{ marginBottom: "24px" }}>
        <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#94a3b8", marginBottom: "8px" }}>
          Job Description <span style={{ color: "#475569", fontWeight: 400 }}>(optional — for match scoring)</span>
        </label>
        <textarea
          value={jobDesc} onChange={e => setJobDesc(e.target.value)}
          placeholder="Paste the job description here..."
          rows={4}
          style={{
            width: "100%", padding: "14px 16px", borderRadius: "14px",
            fontSize: "13px", color: "white", outline: "none", resize: "vertical",
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box",
          }}
          onFocus={e => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
          onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
        />
      </div>

      {error && (
        <div style={{
          padding: "12px 16px", borderRadius: "10px", marginBottom: "16px",
          background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.2)",
          fontSize: "13px", color: "#f87171",
        }}>{error}</div>
      )}

      {/* Analyze button */}
      <button onClick={handleAnalyze} disabled={!file || uploading} style={{
        width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
        padding: "16px", borderRadius: "14px", fontSize: "15px", fontWeight: 700,
        color: "white", border: "none",
        cursor: !file || uploading ? "not-allowed" : "pointer",
        background: !file || uploading ? "rgba(124,58,237,0.3)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
        boxShadow: !file || uploading ? "none" : "0 8px 32px rgba(124,58,237,0.35)",
        transition: "all 0.2s",
      }}>
        {uploading ? (
          <>
            <div style={{ width: "18px", height: "18px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            Analyzing with AI... (this may take 15-20 seconds)
          </>
        ) : (
          <><FileText size={18} /> Analyze My Resume <ArrowRight size={16} /></>
        )}
      </button>

      <div style={{ marginTop: "20px", padding: "16px 20px", borderRadius: "12px", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: "12px", fontWeight: 600, color: "#475569", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>What we analyze</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
          {["ATS Compatibility", "Keyword Match", "Impact Scoring", "Role Prediction", "Skill Gap Analysis", "Course Recommendations"].map((item) => (
            <div key={item} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px", color: "#64748b" }}>
              <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#8b5cf6", flexShrink: 0 }} />
              {item}
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}