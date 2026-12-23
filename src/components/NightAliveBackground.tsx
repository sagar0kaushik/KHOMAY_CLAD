import React from 'react';
import { motion } from 'framer-motion';

export const NightAliveBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 bg-[#040404]">
      {/* Velvety Deep Dark Night Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020306] via-[#040508] to-[#000000]" />

      {/* Layer 1: Ambient Deep Indigo Atmosphere in Sky */}
      <div className="absolute -top-32 -left-32 w-[65vw] h-[65vh] rounded-full bg-[radial-gradient(circle,_rgba(12,24,44,0.4)_0%,_transparent_70%)] blur-[80px]" />

      {/* Layer 2: Warm Amber Architectural Back-Glow (Behind the night facade building) */}
      <motion.div
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [0.97, 1.04, 0.97],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-20 right-0 w-[55vw] h-[70vh] rounded-full bg-[radial-gradient(ellipse_at_bottom_right,_rgba(201,168,130,0.16)_0%,_rgba(180,120,60,0.06)_45%,_transparent_75%)] blur-[70px]"
      />

      {/* Layer 3: Interactive Soft Cursor Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-700 opacity-60 hidden md:block"
        style={{
          background: `radial-gradient(700px circle at 50% 50%, rgba(255, 255, 255, 0.02), transparent 80%)`,
        }}
      />

      {/* Layer 4: Top & Bottom Seamless Vignettes */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black via-black/40 to-transparent" />
    </div>
  );
};

export default NightAliveBackground;
