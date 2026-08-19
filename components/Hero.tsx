"use client";

import { Check, Mic, Play } from "lucide-react";

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-slate-50/50 dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center animate-fade-in">
          
          {/* Left Column: Heading & CTAs */}
          <div className="space-y-8 max-w-xl">
            {/* Small Badge */}
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-xs font-semibold tracking-wide border border-blue-100 dark:border-blue-900/40 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse"></span>
              <span>AI-Powered Interview Practice</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white leading-tight tracking-tight">
              Practice Interviews. <br />
              <span className="text-blue-600 dark:text-blue-400">Build Confidence.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Prepare for technical interviews with realistic questions and clear feedback that helps you improve. Practice in a stress-free environment.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={(e) => handleScroll(e, "demo")}
                className="px-6 py-3 text-center text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Start Practicing
              </button>
              <button
                onClick={(e) => handleScroll(e, "demo")}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xs hover:shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Play className="h-4 w-4 mr-2 fill-slate-500 dark:fill-slate-400 text-slate-500 dark:text-slate-400" />
                See Demo
              </button>
            </div>

            {/* Checkmarks / Benefits */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-900 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 p-1 rounded-full mr-2">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                Technical Questions
              </div>
              <div className="flex items-center text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 p-1 rounded-full mr-2">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                Instant Feedback
              </div>
              <div className="flex items-center text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 p-1 rounded-full mr-2">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                Personalized Practice
              </div>
            </div>
          </div>

          {/* Right Column: Mockup Card */}
          <div className="w-full max-w-lg mx-auto lg:ml-auto">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-6 md:p-8 space-y-6">
              {/* Card Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-50 dark:border-slate-850">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">AI Mock Interview</span>
                </div>
                <span className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2.5 py-1 rounded-md">
                  Question 3 of 10
                </span>
              </div>

              {/* Card Question */}
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  Explain the difference between REST and GraphQL.
                </h3>
              </div>

              {/* Start Answer Button */}
              <div className="flex justify-center py-4">
                <button
                  type="button"
                  onClick={(e) => handleScroll(e, "demo")}
                  className="w-full max-w-xs flex items-center justify-center space-x-2 px-5 py-3 border border-dashed border-blue-300 dark:border-blue-800 bg-blue-50/30 dark:bg-blue-950/15 text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/25 rounded-xl transition-colors cursor-pointer group"
                >
                  <Mic className="h-4.5 w-4.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-semibold">Start Answer</span>
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>Interview Progress</span>
                  <span>80%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: "80%" }}></div>
                </div>
              </div>

              {/* AI Feedback Section */}
              <div className="pt-4 border-t border-slate-50 dark:border-slate-850 space-y-3">
                <div className="flex items-center space-x-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">AI Feedback</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100/50 dark:border-slate-800/50 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Technical Knowledge</span>
                    <div className="flex justify-between items-baseline">
                      <span className="text-lg font-black text-slate-800 dark:text-white">84%</span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Good</span>
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-950 border border-slate-100/50 dark:border-slate-800/50 rounded-xl p-3 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Communication</span>
                    <div className="flex justify-between items-baseline">
                      <span className="text-lg font-black text-slate-800 dark:text-white">78%</span>
                      <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Clear</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
