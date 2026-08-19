"use client";

import { ArrowRight } from "lucide-react";

export default function CTA() {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background visual accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.1),transparent_40%)]"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-6">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Ready for your next interview?
        </h2>
        
        {/* Supporting text */}
        <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          Practice today and walk into your next interview with more confidence.
        </p>

        {/* CTA Button */}
        <div className="pt-4 flex justify-center">
          <button
            onClick={(e) => handleScroll(e, "demo")}
            className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all cursor-pointer group"
          >
            Start Practicing
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
