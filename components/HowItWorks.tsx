import { CheckSquare, MessageSquare, ClipboardCheck } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose Interview",
      description: "Select the role and interview type you want to practice.",
      icon: CheckSquare,
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50/50 dark:bg-blue-950/20",
    },
    {
      number: "02",
      title: "Answer Questions",
      description: "Answer realistic interview questions just like a real interview.",
      icon: MessageSquare,
      color: "text-purple-600 dark:text-purple-400",
      bg: "bg-purple-50/50 dark:bg-purple-950/20",
    },
    {
      number: "03",
      title: "Get Feedback",
      description: "Review feedback and understand what you should improve.",
      icon: ClipboardCheck,
      color: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50/30 dark:bg-slate-900/10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">Workflow</span>
          <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How PrepPilot AI Works
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
            Get ready for your next big opportunity in three simple steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div 
                key={idx}
                className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-300 group"
              >
                {/* Step Number Background */}
                <div className="absolute top-6 right-8 text-5xl font-black text-slate-100 dark:text-slate-800/40 select-none tracking-tighter group-hover:text-blue-50 dark:group-hover:text-slate-800/80 transition-colors duration-300">
                  {step.number}
                </div>

                {/* Icon Wrapper */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${step.bg} ${step.color} mb-6`}>
                  <IconComponent className="h-6 w-6 stroke-[2]" />
                </div>

                {/* Content */}
                <div className="space-y-3 relative z-10">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.description}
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
