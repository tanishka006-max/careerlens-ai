# CareerLens AI 🎯

AI-Powered Career Advisor — Resume Analysis, ATS Scoring, Skill Gap Analysis, Roadmap & Career Mentor Chatbot.

## Features
- 📄 Resume Upload & PDF Parsing
- 🤖 AI-Powered ATS Score & Analysis (Groq/Llama)
- 🎯 Role Prediction & Skill Gap Analysis
- 🗺️ Personalized Learning Roadmap
- 💬 Real AI Career Mentor Chatbot
- 📊 Resume History & Progress Tracking
- 💼 Job Recommendations

## Tech Stack
**Frontend:** Next.js 15, TypeScript, Tailwind CSS, Zustand

**Backend:** Node.js, Express, TypeScript, Prisma ORM

**Database:** PostgreSQL (Supabase)

**AI:** Groq API (Llama 3.3 70B)

## Setup Instructions

### Backend
```bash
cd backend
npm install
# Create .env file with:
# PORT=5000
# ANTHROPIC_API_KEY=your_key
# GROQ_API_KEY=your_key
# JWT_SECRET=your_secret
# DATABASE_URL=your_supabase_url
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# Create .env.local file with:
# NEXT_PUBLIC_API_URL=http://localhost:5000/api
npm run dev
```

## Environment Variables

### Backend `.env`
| Variable | Description |
|---|---|
| PORT | Server port (5000) |
| GROQ_API_KEY | Groq API key |
| JWT_SECRET | Random secret string |
| DATABASE_URL | Supabase PostgreSQL URL |

### Frontend `.env.local`
| Variable | Description |
|---|---|
| NEXT_PUBLIC_API_URL | Backend API URL |