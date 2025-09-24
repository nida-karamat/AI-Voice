import React from "react";
import { FaRegCalendarCheck } from "react-icons/fa";
import { HiOutlineArrowRight } from "react-icons/hi";
import { BsCreditCard } from "react-icons/bs";
import { MdOutlineSupportAgent } from "react-icons/md";
import { GoDotFill } from "react-icons/go";


const ReadyToTransform = () => {
  return (
    <section className="w-full py-16 px-4 bg-gradient-to-br from-blue-700 to-blue-900">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Ready to Transform Your Business <br className="hidden sm:block" /> with AI?
        </h2>
        <p className="text-blue-100 text-base sm:text-lg md:text-xl mb-8">
          Join thousands of companies already using Ran AI to revolutionize their operations. Start your AI transformation journey today.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-8">
          <button className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-md shadow hover:bg-blue-50 transition w-full sm:w-auto justify-center">
            <FaRegCalendarCheck className="text-xl" />
            Book a Demo
            <HiOutlineArrowRight className="text-lg" />
          </button>
          <button className="flex items-center gap-2 bg-white text-blue-700 font-semibold px-6 py-3 rounded-md shadow hover:bg-blue-50 transition w-full sm:w-auto justify-center">
            Learn More
          </button>
        </div>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-blue-100 text-xs">
          <div className="flex items-center gap-1"><GoDotFill/>
            Free 30-day trial
          </div>
          <div className="flex items-center gap-1"><GoDotFill/>
            No credit card required
          </div>
          <div className="flex items-center gap-1"><GoDotFill/>
            24/7 support
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReadyToTransform;