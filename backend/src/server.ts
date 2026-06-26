import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import resumeRoutes from "./routes/resume.routes";
import chatRoutes from "./routes/chat.routes";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "CareerLens AI Backend is running! 🚀" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

import adminRoutes from "./routes/admin";
app.use("/api/admin", adminRoutes);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/chat", chatRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});