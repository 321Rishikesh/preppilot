import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrepPilot AI | AI-Powered Mock Interview Practice",
  description: "Prepare for technical interviews with realistic questions and receive instant, personalized feedback to build your confidence and ace your interviews.",
  keywords: ["mock interview", "interview prep", "AI interview practice", "technical interview help", "SQL vs NoSQL prep"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`}>
      <body className="bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen flex flex-col antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}
