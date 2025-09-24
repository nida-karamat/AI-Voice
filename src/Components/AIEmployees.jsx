import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaRegClipboard } from "react-icons/fa";
import { IoMdHeadset } from "react-icons/io";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

const features = [
  {
    icon: <FaRegHeart className="w-7 h-7 text-blue-700" />,
    tag: "Healthcare",
    stat: "~40% fewer missed calls",
    title: "AI Receptionist",
    desc: "Never miss another call",
    bullets: ["24/7 availability", "Call routing", "Professional handling"],
  },
  {
    icon: <FaRegClipboard className="w-7 h-7 text-blue-700" />,
    tag: "Healthcare",
    stat: "Boosts attendance ~35%",
    title: "Healthcare Assistant",
    desc: "Multilingual patient support with sensitivity",
    bullets: [
      "Appointment reminders",
      "Health screening",
      "Prescription refills",
    ],
  },
  {
    icon: (
      // Chip icon (simulate with a briefcase)
      <svg
        className="w-7 h-7 text-blue-700"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 7V6a4 4 0 00-8 0v1M5 7h14a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2z"
        />
      </svg>
    ),
    tag: "Technology",
    stat: "~60% more leads",
    title: "Sales Representative",
    desc: "Qualify leads & schedule demos around the clock",
    bullets: ["Lead qualification", "CRM integration", "Automated follow-ups"],
  },
  {
    icon: <IoMdHeadset className="w-7 h-7 text-blue-700" />,
    tag: "SaaS / Customer Support",
    stat: "~80% first-call resolution",
    title: "Support Agent",
    desc: "Resolve issues quickly, in multiple languages",
    bullets: ["Technical support", "Billing inquiries", "Product guidance"],
  },
];

const AIEmployees = () => {
  return (
    <section className="w-full py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4">
          Transform Your Business with{" "}
          <span className="text-blue-700">AI Employees</span>
        </h2>
        <p className="text-gray-500 text-center text-base sm:text-lg md:text-xl mb-12 max-w-3xl mx-auto">
          See how AI employees are revolutionizing operations across industries,
          delivering measurable results and exceptional customer experiences.
        </p>
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="bg-violet-50 border border-blue-100 rounded-2xl p-6 flex flex-col gap-3 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {f.icon}
                  <span className="bg-gray-100 text-gray-700 text-xs font-semibold px-2 py-0.5 rounded">
                    {f.tag}
                  </span>
                </div>
                <span className="text-xs text-blue-700 font-semibold">
                  {f.stat}
                </span>
              </div>
              <div className="font-bold text-lg text-gray-900">{f.title}</div>
              <div className="text-gray-600 text-sm mb-2">{f.desc}</div>
              <ul className="text-blue-700 text-sm space-y-1">
                {f.bullets.map((b, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <IoMdCheckmarkCircleOutline className="text-blue-900" />

                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AIEmployees;
