import React from 'react';
import HeroImge from '../assets/images/HeroImge.png'; // Adjust path if needed

const AIVoice = () => {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between min-h-[70vh] px-4 py-12 bg-white overflow-hidden">
      {/* Left: Main Content */}
      <div className="w-full md:w-1/2 max-w-3xl text-center md:text-left z-10 md:ml-20">
        <h1 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
          Hire AI Voice
          <span className="block">
            Employees
          </span>
          <span className="block text-blue-700">
            That Never Miss a
          </span>
          <span className="block text-blue-700">
            Call
          </span>
        </h1>
        <p className="mt-4 text-sm sm:text-base md:text-lg lg:text-xl text-gray-500 font-medium px-2 sm:px-0">
          Receptionists, nurses, and support agents — 
          <span className='block'>deployed in hours, speaking your customer's</span>
          <span className='block'>language.</span>
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start items-center gap-4 w-full sm:w-auto">
          <button className="bg-blue-800 text-white px-6 sm:px-8 py-3 rounded-md font-semibold shadow hover:bg-blue-600 transition w-full sm:w-auto">
            Book a Demo
          </button>
          <button className="border border-blue-700 text-blue-700 px-6 sm:px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition w-full sm:w-auto">
            Try Live Demo
          </button>
        </div>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
        <img
          src={HeroImge}
          alt="AI Voice Employee"
          className="rounded-full w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 "
        />
      </div>
    </section>
  );
};

export default AIVoice;
