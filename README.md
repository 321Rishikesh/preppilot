## Project

PrepPilot AI is a responsive landing page for an AI-powered mock interview platform.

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

## Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* Lucide React (Icons)
* MongoDB Node.js Driver
* bcryptjs and jose (password hashing and signed sessions)

## Run Locally

```bash
# Install dependencies
npm install

# Create .env.local with your server-only configuration
# MONGODB_URI=your-mongodb-connection-string
# MONGODB_DB=preppilot
# AUTH_SECRET=replace-with-a-long-random-secret

# Start development server
npm run dev
```

Users can create an account at `/register`, sign in at `/login`, and manage their profile and saved practice history at `/profile`. The MongoDB URI must remain in `.env.local` or your deployment provider's environment settings; never prefix it with `NEXT_PUBLIC_`.

## Build

```bash
# Compile and build production bundle
npm run build
```
