import { Code2, Award, Zap, History } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Technical Questions",
      description: "Practice questions related to programming, databases, operating systems, networking, and other technical topics.",
      icon: Code2,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50/50 dark:bg-blue-950/20",
    },
    {
      title: "AI Feedback",
      description: "Get structured feedback on your answers.",
      icon: Award,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50/50 dark:bg-purple-950/20",
    },
    {
      title: "Communication Analysis",
      description: "Understand whether your answers are clear and well structured.",
      icon: Zap,
      color: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-50/50 dark:bg-amber-950/20",
    },
    {
      title: "Practice History",
      description: "Review previous practice sessions.",
      icon: History,
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50/50 dark:bg-indigo-950/20",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Core Features</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Designed for Career Success
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Everything you need to prepare, practice, and ace your technical interviews.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5"
              >
                {/* Icon Wrapper */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${feature.bg} ${feature.color} shrink-0`}>
                  <IconComponent className="h-6 w-6 stroke-[2]" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
