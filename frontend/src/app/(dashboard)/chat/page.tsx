"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Trash2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  time: string;
}

const suggestions = [
  "What skills should I learn first?",
  "How do I improve my ATS score?",
  "What salary should I expect?",
  "How do I explain a gap in my resume?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadHistory = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/history`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const data = await res.json();

      if (data.messages && data.messages.length > 0) {
        setMessages(
          data.messages.map((m: any) => ({
            role: m.role,
            content: m.content,
            time: new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          }))
        );
      } else {
        // Welcome message if no history
        setMessages([{
          role: "assistant",
          content: "Hi! I'm your AI Career Mentor. I've analyzed your resume and I'm ready to help you land your dream job. Ask me anything about your career path, skill gaps, interview prep, or how to improve your resume!",
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = {
      role: "user", content: text,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/chat/message`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({ message: text }),
        }
      );
      const data = await res.json();

      setMessages(prev => [...prev, {
        role: "assistant",
        content: data.reply || "Sorry, I could not respond.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "Sorry, connection error. Please try again.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = async () => {
    try {
      const token = localStorage.getItem("token");
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/chat/clear`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages([{
        role: "assistant",
        content: "Chat cleared! How can I help you today?",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", color: "#ECECF1" }}>
      {/* Header */}
      <div style={{
        padding: "20px 32px", borderBottom: "1px solid rgba(255,255,255,0.06)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(8,11,20,0.8)", backdropFilter: "blur(20px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{
            width: "40px", height: "40px", borderRadius: "12px",
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <Sparkles size={18} color="white" />
          </div>
          <div>
            <div style={{ fontSize: "15px", fontWeight: 700, color: "white" }}>AI Career Mentor</div>
            <div style={{ fontSize: "12px", color: "#22c55e", display: "flex", alignItems: "center", gap: "5px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e" }} />
              Online · Knows your resume
            </div>
          </div>
        </div>
        <button onClick={clearChat} style={{
          display: "flex", alignItems: "center", gap: "6px",
          padding: "8px 14px", borderRadius: "9px", fontSize: "12px",
          color: "#64748b", background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)", cursor: "pointer",
        }}>
          <Trash2 size={13} /> Clear chat
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {loadingHistory ? (
          <div style={{ color: "#475569", fontSize: "13px" }}>Loading chat history...</div>
        ) : (
          messages.map((msg, i) => (
            <div key={i} style={{ display: "flex", gap: "12px", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
              {msg.role === "assistant" && (
                <div style={{
                  width: "32px", height: "32px", borderRadius: "10px", flexShrink: 0,
                  background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Bot size={16} color="white" />
                </div>
              )}
              <div style={{ maxWidth: "70%" }}>
                <div style={{
                  padding: "12px 16px",
                  borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  fontSize: "14px", lineHeight: 1.6,
                  background: msg.role === "user"
                    ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                    : "rgba(255,255,255,0.05)",
                  border: msg.role === "assistant" ? "1px solid rgba(255,255,255,0.08)" : "none",
                  color: msg.role === "user" ? "white" : "#d1d5db",
                }}>
                  {msg.content}
                </div>
                <div style={{ fontSize: "11px", color: "#334155", marginTop: "4px", textAlign: msg.role === "user" ? "right" : "left" }}>
                  {msg.time}
                </div>
              </div>
              {msg.role === "user" && (
                <div style={{
                  width: "32px", height: "32px", borderRadius: "10px", flexShrink: 0,
                  background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <User size={16} color="#94a3b8" />
                </div>
              )}
            </div>
          ))
        )}

        {loading && (
          <div style={{ display: "flex", gap: "12px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "10px",
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <Bot size={16} color="white" />
            </div>
            <div style={{
              padding: "14px 18px", borderRadius: "18px 18px 18px 4px",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              display: "flex", gap: "5px", alignItems: "center",
            }}>
              {[0, 0.2, 0.4].map((d, i) => (
                <div key={i} style={{
                  width: "6px", height: "6px", borderRadius: "50%", background: "#8b5cf6",
                  animation: `bounce 1s ease infinite ${d}s`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 1 && !loadingHistory && (
        <div style={{ padding: "0 32px 12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => sendMessage(s)} style={{
              padding: "8px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: 500,
              color: "#a855f7", background: "rgba(168,85,247,0.1)",
              border: "1px solid rgba(168,85,247,0.2)", cursor: "pointer",
            }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div style={{ padding: "16px 32px 24px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{
          display: "flex", gap: "10px", padding: "10px 10px 10px 18px",
          borderRadius: "16px", background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.09)",
        }}>
          <input
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)}
            placeholder="Ask your career mentor anything..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: "14px", color: "white" }}
          />
          <button onClick={() => sendMessage(input)} disabled={!input.trim() || loading} style={{
            width: "36px", height: "36px", borderRadius: "10px", border: "none",
            display: "flex", alignItems: "center", justifyContent: "center",
            background: input.trim() && !loading ? "linear-gradient(135deg, #7c3aed, #a855f7)" : "rgba(255,255,255,0.06)",
            cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            transition: "all 0.2s", flexShrink: 0,
          }}>
            <Send size={15} color={input.trim() && !loading ? "white" : "#475569"} />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
        input::placeholder { color: #334155; }
      `}</style>
    </div>
  );
}