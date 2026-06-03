"use client";

import { motion } from "framer-motion";

const Logo = () => (
  <a href="#hero" aria-label="Aasif Ali - Home">
    <motion.div
      className="flex items-center gap-2.5"
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.15 }}
    >
      {/* Code icon mark */}
      <div className="w-8 h-8 rounded-lg bg-[var(--violet)] flex items-center justify-center flex-shrink-0 shadow-[0_0_14px_rgba(124,58,237,0.3)]">
        <svg viewBox="0 0 18 18" fill="none" className="w-[15px] h-[15px]">
          {/* Left bracket < */}
          <path
            d="M6 4.5L2.5 9L6 13.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right bracket > */}
          <path
            d="M12 4.5L15.5 9L12 13.5"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Slash / */}
          <line
            x1="11"
            y1="3.5"
            x2="7"
            y2="14.5"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Name */}
      <div className="flex flex-col leading-none gap-0.5">
        <span className="text-white font-bold text-[14px] tracking-tight">
          Aasif Ali
        </span>
        <span className="text-white/30 mt-1 text-[9px] font-semibold tracking-[0.15em] uppercase">
          Fullstack Gen-AI Engineer
        </span>
      </div>
    </motion.div>
  </a>
);

export default Logo;
