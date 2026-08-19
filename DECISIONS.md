# Architecture Decisions - PrepPilot AI

This document details the key design decisions, trade-offs, and tool usage during the implementation of the PrepPilot AI landing page.

---

## 1. Why This Approach?

* **Part 2 Frontend Track Focus**: The primary goal is to evaluate UI/UX design quality, component structure, styling fidelity, and mobile responsiveness. Creating a frontend-focused Next.js App Router application is the cleanest, most performant way to showcase these details.
* **Simulated Interactivity**: Instead of static mockups or a heavy API connection, we implemented a simulated state-machine in the demo section. Using standard React `useState` hooks and simple timers, a candidate can experience the "recording, processing, and feedback" flow purely in the browser.
* **Minimalist Architecture**: We kept the structure flat, avoiding custom state managers (like Redux) or heavy state routers. This ensures that a junior developer can explain every file and component in under 5 minutes during an interview.

---

## 2. Trade-offs

* **Simulated vs. Real Systems**: We prioritized UI Polish and responsive design over implementing a functional recording backend, database storage, and AI analysis API. This allows the landing page to load instantly and remain self-contained.
* **Direct Component Layout**: To avoid directory-navigation overhead during code review, helper hooks, and complex data-fetching wrappers were omitted. Standard array maps and inline state transitions are utilized for clarity.
* **Future Steps**: With more time and resources, this landing page would be connected to:
  1. A browser Web Audio API wrapper to record real audio chunks.
  2. A secure Next.js server action/route handler connected to a Whisper/GPT API to transcribe and evaluate mock answers in real time.
  3. NextAuth.js for student/interviewer profiles.

---

## 3. AI Usage

* **Collaboration Method**: AI tools were utilized to generate initial boilerplate layouts and refine color contrasts for optimal readability.
* **Verification and Refinement**: The final components, TypeScript types, and styling constraints were reviewed, modified, and simplified manually. This ensures that the code follows standard, clean, and easily-explainable patterns that a developer can comfortably defend during an interview.
