import React from "react";
import { GrDeploy } from "react-icons/gr";
import { GoDotFill } from "react-icons/go";

const steps = [
  {
    title: "Configure",
    subtitle: "Upload scripts & call flows",
    icon: (
      <svg
        className="w-7 h-7 text-blue-700"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
      </svg>
    ),
    desc: "Customize your AI employee’s responses, call flows, and integration settings in minutes.",
    bullets: [
      "Upload call scripts",
      "Define workflows",
      "Set business rules",
      "Configure integrations",
    ],
  },
  {
    title: "Train",
    subtitle: "NLP learns your processes",
    icon: (
      <svg
        className="w-7 h-7 text-violet-600"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8M12 8v8" />
      </svg>
    ),
    desc: "Our advanced AI learns your specific business processes, terminology, and customer interaction patterns.",
    bullets: [
      "Natural language processing",
      "Business context learning",
      "Industry-specific training",
      "Quality assurance",
    ],
  },
  {
    title: "Deploy",
    subtitle: "Live in 48h",
    icon: <GrDeploy />,
    desc: "Your AI employee goes live and starts handling calls with full monitoring and support.",
    bullets: [
      "Phone system integration",
      "Real-time monitoring",
      "Performance analytics",
      "24/7 support",
    ],
    badge: "2h Time to deployment",
  },
];

const RanVoiceWork = () => {
  return (
    <section className="w-full py-16 px-4 bg-blue-50">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-3">
          How RanVoice <span className="text-blue-700">Works</span>
        </h2>
        <p className="text-gray-500 text-center text-base sm:text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          Get your AI voice employee up and running in just three simple steps
        </p>
        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col gap-3 shadow-sm hover:shadow-lg transition relative"
            >
              {/* Badge for Deploy */}
              {step.badge && (
                <span className="absolute -top-3  bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {step.badge}
                </span>
              )}
              <div className="flex items-center gap-3 mb-2">
                {step.icon}
                <div>
                  <div className="font-bold text-lg sm:text-xl md:text-2xl">
                    {step.title}
                  </div>
                  <div className="text-gray-500 text-xs">{step.subtitle}</div>
                </div>
              </div>
              <div className="text-gray-700 text-sm mb-2">{step.desc}</div>
              <ul className="text-blue-700 text-sm space-y-1">
                {step.bullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <GoDotFill />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* CTA Button */}
        <div className="flex flex-col items-center">
          <button className="bg-blue-900 text-white px-8 py-3 rounded-md font-semibold shadow hover:bg-blue-800 transition mb-2">
            Start Your 48-Hour Setup
          </button>
          <span className="text-xs text-gray-400">
            No credit card required • Free consultation included
          </span>
        </div>
      </div>
    </section>
  );
};

export default RanVoiceWork;
