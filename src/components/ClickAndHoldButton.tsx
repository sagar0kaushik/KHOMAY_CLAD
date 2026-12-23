import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface ClickAndHoldButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

export const ClickAndHoldButton: React.FC<ClickAndHoldButtonProps> = ({
  to = '/products',
  label = 'CLICK & HOLD',
  className = '',
}) => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const animRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const HOLD_DURATION = 750; // 0.75s hold duration

  // Pill SVG geometry (250px width × 54px height)
  const width = 250;
  const height = 54;
  const strokeWidth = 2;
  const innerW = width - strokeWidth;
  const innerH = height - strokeWidth;
  const radius = innerH / 2;
  const perimeter = 2 * (innerW - innerH) + Math.PI * innerH; // ~541.6px
  const strokeDashoffset = perimeter - (progress / 100) * perimeter;

  const startHold = () => {
    if (startTimeRef.current !== null) return;
    setIsHolding(true);
    startTimeRef.current = performance.now();

    const loop = (now: number) => {
      if (!startTimeRef.current) return;
      const elapsed = now - startTimeRef.current;
      const currentProgress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setProgress(currentProgress);

      if (currentProgress < 100) {
        animRef.current = requestAnimationFrame(loop);
      } else {
        setIsHolding(false);
        navigate(to);
      }
    };

    animRef.current = requestAnimationFrame(loop);
  };

  const cancelHold = () => {
    setIsHolding(false);
    startTimeRef.current = null;
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setProgress(0);
  };

  const handleClick = () => {
    navigate(to);
  };

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Delicate Ambient Glow on Hold */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-500 pointer-events-none blur-xl ${
          isHolding
            ? 'bg-[#C9A882]/25 scale-115 opacity-100'
            : 'bg-white/5 opacity-40 group-hover:opacity-75 scale-100'
        }`}
      />

      {/* Main Frosted Liquid Glass Pill Button */}
      <motion.button
        type="button"
        onPointerDown={(event) => { if (event.button === 0 && event.pointerType === 'mouse') startHold(); }}
        onPointerUp={cancelHold}
        onPointerCancel={cancelHold}
        onPointerLeave={cancelHold}
        onBlur={cancelHold}
        onClick={handleClick}
        whileTap={{ scale: 0.985 }}
        className="group relative w-[220px] sm:w-[250px] h-[50px] sm:h-[54px] rounded-full flex items-center justify-between px-6 cursor-pointer select-none focus-visible:outline focus-visible:outline-2 transition-colors duration-300"
        style={{
          // Ultra-translucent frosted liquid glass allowing animated background to show through in blur
          background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 45%, rgba(0, 0, 0, 0.25) 100%)',
          backdropFilter: 'blur(16px) saturate(160%)',
          WebkitBackdropFilter: 'blur(16px) saturate(160%)',
          border: '1px solid rgba(255, 255, 255, 0.18)',
          boxShadow: `
            0 14px 36px -8px rgba(0, 0, 0, 0.65),
            inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.35),
            inset 0 -1px 2px 0 rgba(0, 0, 0, 0.4)
          `,
        }}
        aria-label={`${label} to explore facade systems`}
      >
        {/* Subtle Specular Top Sheen */}
        <div
          className="absolute inset-x-6 top-0 h-[1px] pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.35) 50%, transparent 100%)',
          }}
        />

        {/* Concentric Inner Liquid Bevel Pill Ring */}
        <div
          className="absolute inset-[5px] rounded-full pointer-events-none transition-colors duration-300"
          style={{
            border: '1px solid rgba(255, 255, 255, 0.10)',
            boxShadow: 'inset 0 1px 1.5px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 1.5px 0 rgba(0, 0, 0, 0.25)',
          }}
        />

        {/* Calibrated SVG Pill Perimeter Track & Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
        >
          {/* Base Hairline Track */}
          <rect
            x={strokeWidth / 2}
            y={strokeWidth / 2}
            width={innerW}
            height={innerH}
            rx={radius}
            ry={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.10)"
            strokeWidth={1}
            className="transition-colors duration-300 group-hover:stroke-white/20"
          />

          {/* Active Liquid Progress Stroke */}
          <rect
            x={strokeWidth / 2}
            y={strokeWidth / 2}
            width={innerW}
            height={innerH}
            rx={radius}
            ry={radius}
            fill="none"
            stroke="#C9A882"
            strokeWidth={strokeWidth}
            strokeDasharray={perimeter}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-75 ease-linear"
            style={{
              filter: isHolding
                ? 'drop-shadow(0 0 8px rgba(201, 168, 130, 0.9))'
                : 'drop-shadow(0 0 2px rgba(201, 168, 130, 0.3))',
            }}
          />
        </svg>

        {/* Content Inside Pill: Direction Arrow + Label */}
        <div className="relative z-10 w-full flex items-center justify-between">
          {/* Label */}
          <span className="text-[11px] sm:text-[11.5px] font-sans font-light tracking-[0.20em] uppercase text-[#E5E0D8] group-hover:text-white transition-colors duration-300">
            {label}
          </span>

          {/* Golden Arrow in Circle Accent */}
          <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#C9A882] group-hover:text-white group-hover:bg-[#C9A882]/20 transition-colors duration-300">
            <ArrowRight
              size={13}
              strokeWidth={1.8}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </motion.button>
    </div>
  );
};

export default ClickAndHoldButton;
