"use client";

import { Mic } from "lucide-react";

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 py-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          
          {/* Logo and Tagline */}
          <div className="flex flex-col items-center md:items-start space-y-2">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-md">
                <Mic className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-slate-800 dark:text-white tracking-tight">PrepPilot AI</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Practice smarter. Interview better.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-8 text-sm font-medium">
            <a
              href="#"
              onClick={(e) => handleScroll(e, "hero")}
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Home
            </a>
            <a
              href="#features"
              onClick={(e) => handleScroll(e, "features")}
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => handleScroll(e, "how-it-works")}
              className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              How It Works
            </a>
          </div>

          {/* Copyright Info */}
          <div className="text-xs text-slate-400 dark:text-slate-500">
            &copy; 2026 PrepPilot AI. All rights reserved.
          </div>

        </div>
      </div>
    </footer>
  );
}
