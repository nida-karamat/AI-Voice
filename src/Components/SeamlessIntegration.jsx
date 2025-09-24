import React from "react";
import {
  FaRegHeart,
  FaRegCalendarAlt,
  FaRegCommentDots,
  FaRegChartBar,
} from "react-icons/fa";
import { FiPhoneCall, FiZap, FiRefreshCw } from "react-icons/fi";
import { MdOutlineBusinessCenter } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu"; // or use any shield icon from react-icons

const features = [
  {
    icon: <FiZap className="w-7 h-7 text-white" />,
    title: "Quick Setup",
    desc: "Connect your existing tools in minutes with our pre-built integrations",
  },
  {
    icon: <LuShieldCheck className="w-7 h-7 text-white" />,
    title: "Secure & Compliant",
    desc: "Enterprise-grade security with HIPAA, SOC2, and GDPR compliance",
  },
  {
    icon: <FiRefreshCw className="w-7 h-7 text-white" />,
    title: "Real-time Sync",
    desc: "Bidirectional data sync keeps all your systems up to date",
  },
];

const integrations = [
  {
    icon: <MdOutlineBusinessCenter className="w-7 h-7 text-white" />,
    title: "CRM Systems",
    items: ["HubSpot", "Salesforce"],
    more: "2 more integrations",
  },
  {
    icon: <FiPhoneCall className="w-7 h-7 text-white" />,
    title: "Phone Systems",
    items: ["Twilio", "RingCentral"],
    more: "2 more integrations",
  },
  {
    icon: <FaRegHeart className="w-7 h-7 text-white" />,
    title: "Healthcare Systems",
    items: ["Epic", "Cerner"],
    more: "2 more integrations",
  },
  {
    icon: <FaRegCalendarAlt className="w-7 h-7 text-white" />,
    title: "Scheduling Tools",
    items: ["Calendly", "Acuity"],
    more: "2 more integrations",
  },
  {
    icon: <FaRegCommentDots className="w-7 h-7 text-white" />,
    title: "Communication",
    items: ["Slack", "Microsoft Teams"],
    more: "2 more integrations",
  },
  {
    icon: <FaRegChartBar className="w-7 h-7 text-white" />,
    title: "Analytics & BI",
    items: ["Google Analytics", "Tableau"],
    more: "2 more integrations",
  },
];

const SeamlessIntegration = () => {
  return (
    <section className="w-full py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-3">
          Seamless <span className="text-blue-700">Integration</span>
        </h2>
        <p className="text-gray-500 text-center text-base sm:text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          RanVoice connects with your existing tools and systems.{" "}
          <span className="text-blue-700 font-medium">No disruption</span> to
          your current workflow.
        </p>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration, idx) => (
            <div
              key={idx}
              className="bg-white border border-blue-100 rounded-2xl p-6 shadow-lg transition relative"
              style={{
                boxShadow:
                  "0 4px 24px 0 rgba(59,130,246,0.10), 0 0 0 3px #e0e7ff",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-lg p-2 flex items-center justify-center shadow-lg"
                  style={{
                    boxShadow: "0 4px 16px 0 rgba(59,130,246,0.25)",
                  }}
                >
                  {integration.icon}
                </div>
                <div className="font-semibold text-lg text-gray-900">
                  {integration.title}
                </div>
              </div>
              <ul className="mb-4">
                {integration.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-gray-700 text-sm flex items-center gap-2 mb-1"
                  >
                    <span className="inline-block w-2 h-2 bg-blue-700 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="flex items-center gap-2 bg-blue-50 rounded-lg px-3 py-2 text-blue-700 text-sm font-medium cursor-pointer hover:bg-blue-100 transition">
                <span className="bg-blue-700 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                  +
                </span>
                {integration.more}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="bg-white border border-blue-100 rounded-2xl p-6 flex items-start gap-4 shadow-lg relative"
              style={{
                boxShadow:
                  "0 4px 24px 0 rgba(59,130,246,0.10), 0 0 0 3px #e0e7ff",
              }}
            >
              {/* Icon with blue gradient background and decorative dots */}
              <div className="relative">
                <div
                  className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl p-3 flex items-center justify-center shadow-lg"
                  style={{
                    boxShadow: "0 4px 16px 0 rgba(59,130,246,0.25)",
                  }}
                >
                  {f.icon}
                </div>
                {/* Decorative dots */}
                <span className="absolute -top-2 -left-2 w-2 h-2 bg-blue-200 rounded-full"></span>
                <span className="absolute -bottom-2 -right-2 w-2 h-2 bg-blue-200 rounded-full"></span>
              </div>
              <div>
                <div className="font-semibold text-lg text-gray-900">
                  {f.title}
                </div>
                <div className="text-gray-500 text-sm mt-1">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SeamlessIntegration;
