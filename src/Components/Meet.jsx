import React from "react";

// Import images
import lisa1 from "../assets/images/Lisa1.jpg";
import Amina from "../assets/images/Amina.jpg";
import daniel from "../assets/images/img3.jpg";
import priya from "../assets/images/img5.jpg";
import diego from "../assets/images/Diego.jpg";


const hires = [
  {
    name: "Lisa",
    role: "Receptionist",
    img: lisa1,
  },
  {
    name: "priya",
    role: "Healthcare Assistant",
    img: priya,
  },
  {
    name: "Daniel",
    role: "Sales Representative",
    img: daniel,
  },
  {
    name: "Amina",
    role: "Medical Doctor",
    img: Amina,
  },
  {
    name: "Diego",
    role: "Support Agent",
    img: diego,
  },
];

const Meet = () => {
  return (
    <section className="w-full py-16 px-4 bg-gradient-to-br from-blue-900 to-blue-800">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Meet Your New Hires
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-12">
          Choose from our diverse team of AI employees, each specialized for
          different roles and industries.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {hires.map((hire, idx) => (
            <div
              key={idx}
              className="bg-white/10 rounded-2xl p-6 flex flex-col items-center shadow-lg backdrop-blur-md border border-white/20 relative"
            >
              {/* Decorative corner dot */}
              <span className="absolute top-3 right-3 w-2 h-2 bg-blue-200 rounded-full"></span>
              <img
                src={hire.img}
                alt={hire.name}
                className="w-20 h-20 rounded-full object-cover shadow mb-4 bg-white p-1"
              />
              <div className="text-white font-semibold text-lg">
                {hire.name}
              </div>
              <div className="text-blue-100 text-sm">{hire.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Meet;
