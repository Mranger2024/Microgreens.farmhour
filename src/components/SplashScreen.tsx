"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const SplashScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if splash screen was already shown in this session
    const hasShown = sessionStorage.getItem("farmhour_splash_shown");
    if (hasShown) {
      setIsVisible(false);
      return;
    }

    // Progress bar animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2; // Increments over 1.5 seconds
      });
    }, 30);

    // Hide splash screen after 2.2 seconds
    const timeout = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem("farmhour_splash_shown", "true");
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07190e]"
        >
          {/* Subtle Ambient Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[80px] pointer-events-none" />

          <div className="relative flex flex-col items-center max-w-xs w-full px-6 text-center">
            {/* Logo Container with Slide & Fade In */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: 0,
                transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
              }}
              className="relative w-44 h-44 mb-6 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/logoa.png" 
                alt="FarmHour Logo" 
                className="w-full h-full object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.3)]" 
              />
            </motion.div>

            {/* Tagline / Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                transition: { delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }
              }}
              className="text-[10px] sm:text-xs font-heading font-extrabold uppercase tracking-[0.25em] text-brand-secondary/80 mb-8"
            >
              Freshness Delivered in Hours
            </motion.p>

            {/* Premium Progress Loader */}
            <div className="w-full h-[3px] bg-emerald-950/40 rounded-full overflow-hidden relative mb-2">
              <motion.div 
                className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 rounded-full"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Loading text */}
            <span className="text-[9px] font-heading font-bold text-emerald-600/60 uppercase tracking-widest">
              Connecting to farm...
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;
