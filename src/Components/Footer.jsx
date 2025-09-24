import React from "react";
import { FaLinkedinIn, FaTwitter, FaGithub, FaYoutube, FaCat } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-4 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between gap-8">
        {/* Brand & Social */}
        <div className="flex-1 min-w-[220px] md:max-w-sm md:pr-6">
          <div className="text-2xl font-bold text-blue-700 mb-2">Ran Ai</div>
          <div className="text-gray-500 mb-4">
            Redefining intelligence with AI-powered solutions for the modern business.
          </div>
          <div className="flex gap-4 text-gray-400 text-xl">
            <a href="#" className="hover:text-blue-700"><FaLinkedinIn /></a>
            <a href="#" className="hover:text-blue-700"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-700"><FaGithub /></a>
            <a href="#" className="hover:text-blue-700"><FaYoutube /></a>
            <a href="#" className="hover:text-blue-700"><FaCat /></a>
          </div>
        </div>
        {/* Links */}
        <div className="flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <div className="font-semibold text-gray-900 mb-2">Solutions</div>
              <ul className="space-y-1">
                <li><a href="#" className="text-blue-700 hover:underline">AI Voice Assistant</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Automation Tools</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Industry Insights</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Machine Learning</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-2">Company</div>
              <ul className="space-y-1">
                <li><a href="#" className="text-blue-700 hover:underline">About Us</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Careers</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Blog</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-2">Resources</div>
              <ul className="space-y-1">
                <li><a href="#" className="text-blue-700 hover:underline">Documentation</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Case Studies</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">White Papers</a></li>
                <li><a href="#" className="text-blue-700 hover:underline">Support</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Divider */}
      <div className="border-t border-gray-300 my-6"></div>
      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 gap-2">
        <div className="text-center md:text-left">© 2025 Ran Ai. All rights reserved.</div>
        <div className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
          <a href="#" className="hover:text-blue-700">Privacy Policy</a>
          <a href="#" className="hover:text-blue-700">Terms of Service</a>
          <a href="#" className="hover:text-blue-700">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;