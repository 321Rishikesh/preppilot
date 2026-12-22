## Project

PrepPilot AI is a Next.js App Router interview-practice workspace with MongoDB persistence, authenticated dashboards, server-side PDF/DOCX extraction, and structured AI question generation/evaluation.

## Features

* Responsive design (optimised for mobile, tablet, laptop, and desktop viewports)
* Simulated mock interview product demo (showing live recording and evaluation flow)
* Comprehensive features overview grid
* Easy-to-follow "How It Works" workflow guide
* Mobile navigation menu with hamburger toggle
* MongoDB-backed user registration and login
* Secure HTTP-only session cookie with hashed passwords
* Editable user profile with target role and bio
* Persistent interview session history and score summaries
* Automatic saving of completed practice evaluations for signed-in users
* Personalized interview setup with eight modes, role, difficulty, duration, and question count
* Server-side PDF/DOCX resume and job-description text extraction
* Persisted interview sessions and per-answer rubric-based evaluation
* Private dashboard and interview history
* Browser text-to-speech and speech-to-text controls with graceful fallback
* AI coach, resume/job matching, company preparation, and static coding review toolkit at `/tools`
* Per-interview performance report at `/report/[id]` with browser PDF print/download workflow

## Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* Lucide React (Icons)
* MongoDB Node.js Driver
* bcryptjs and jose (password hashing and signed sessions)
* pdf-parse and mammoth (document text extraction)

## Run Locally

```bash
# Install dependencies
npm install

# Create .env.local with your server-only configuration
# MONGODB_URI=your-mongodb-connection-string
# MONGODB_DB=preppilot
# AUTH_SECRET=replace-with-a-long-random-secret
# OPENAI_API_KEY=server-side-provider-key
# OPENAI_MODEL=gpt-4o-mini
# OPENAI_API_URL=https://api.openai.com/v1/chat/completions
# AI_PROVIDER=openai
# GEMINI_API_KEY=replace-with-gemini-key
# GEMINI_MODEL=gemini-2.5-flash

# Start development server
npm run dev
```

Users can create an account at `/register`, sign in at `/login`, open their workspace at `/dashboard`, configure a session at `/interview/new`, and review it at `/interview/[id]`. The MongoDB URI and AI key must remain in `.env.local` or deployment environment settings; never prefix them with `NEXT_PUBLIC_`.

The coding lab intentionally performs static AI review only. It does not execute untrusted code on the application server. Production code execution should be connected to a separately isolated runner with resource limits before enabling it.

Set `AI_PROVIDER=gemini` to use Gemini instead of OpenAI. The Gemini key is sent only from server-side route handlers.

## Build

```bash
# Compile and build production bundle
npm run build
```
