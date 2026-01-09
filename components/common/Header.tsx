"use client";

import React, { useState, useEffect } from "react";
import { Clock, Coffee, Zap } from "lucide-react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -40 }}  
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className={`
        w-full fixed top-0 z-50
        transition-all duration-300 ease-out
        ${
          scrolled
            ? "bg-gradient-to-r from-gray-900/95 via-black/95 to-gray-900/95 backdrop-blur-xl shadow-2xl border-b border-orange-500/20"
            : "bg-gradient-to-r from-gray-900/70 via-black/70 to-gray-900/70 backdrop-blur-md border-b border-white/5"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-orange-500/30 blur-xl rounded-full group-hover:bg-orange-400/40 transition-all duration-300"></div>
              <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 p-2 rounded-xl shadow-lg group-hover:shadow-orange-500/50 transition-all duration-300 group-hover:scale-110">
                <Clock size={24} className="text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent group-hover:from-orange-200 group-hover:via-white group-hover:to-orange-200 transition-all duration-300">
                FocusTimer
              </h1>
              <div className="flex items-center gap-1 mt-0.5">
                <Zap size={10} className="text-orange-500" fill="currentColor" />
                <span className="text-[10px] text-gray-500 font-medium tracking-wider uppercase">
                  Powered
                </span>
              </div>
            </div>
          </div>

          {/* Center */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
              {["Focus", "Track", "Break", "Repeat"].map((word, index) => (
                <React.Fragment key={word}>
                  <span
                    className="text-sm font-medium text-gray-300 hover:text-orange-400 transition-colors duration-300"
                    style={{
                      animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  >
                    {word}
                  </span>
                  {index < 3 && (
                    <span className="w-1 h-1 rounded-full bg-orange-500/50"></span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-orange-500/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 group-hover:border-orange-500/40 transition-all duration-300">
                <Coffee size={18} className="text-orange-400" />
                <span className="hidden sm:inline text-sm font-medium text-orange-300">
                  Smart Breaks
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </motion.header>
  );
};

export default Header;
