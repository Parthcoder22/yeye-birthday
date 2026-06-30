import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const BALLOON_COLORS = [
  ['#FF6B6B', '#FF8E53'],
  ['#FF69B4', '#FF1493'],
  ['#A855F7', '#7C3AED'],
  ['#3B82F6', '#06B6D4'],
  ['#10B981', '#34D399'],
  ['#F59E0B', '#FCD34D'],
  ['#EC4899', '#F9A8D4'],
  ['#EF4444', '#FCA5A5'],
];

const BalloonSVG = ({ color1, color2, size = 60 }) => (
  <svg
    width={size}
    height={size * 1.8}
    viewBox="0 0 60 108"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <radialGradient id={`grad-${color1}`} cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="white" stopOpacity="0.4" />
        <stop offset="50%" stopColor={color1} stopOpacity="0.9" />
        <stop offset="100%" stopColor={color2} stopOpacity="1" />
      </radialGradient>
    </defs>
    {/* Balloon body */}
    <ellipse cx="30" cy="34" rx="28" ry="33" fill={`url(#grad-${color1})`} />
    {/* Shine */}
    <ellipse cx="20" cy="20" rx="8" ry="5" fill="white" opacity="0.3" transform="rotate(-20 20 20)" />
    {/* Knot */}
    <path d="M28 67 Q30 72 32 67" stroke={color2} strokeWidth="2" fill="none" />
    {/* String */}
    <path
      d="M30 70 Q25 80 30 90 Q35 100 30 108"
      stroke="#aaa"
      strokeWidth="1.2"
      fill="none"
      strokeDasharray="2,1"
    />
  </svg>
);

const SingleBalloon = ({ index, total }) => {
  const colorPair = BALLOON_COLORS[index % BALLOON_COLORS.length];
  const size = 45 + Math.random() * 30;
  const startX = (Math.random() * 80 + 10); // 10%-90% of viewport width
  const xWobble = (Math.random() * 80 - 40); // -40 to +40
  const duration = 8 + Math.random() * 6; // 8-14 seconds
  const delay = Math.random() * 4;

  return (
    <motion.div
      className="absolute bottom-0 pointer-events-none"
      style={{ left: `${startX}%` }}
      initial={{ y: '110vh', x: 0, opacity: 0 }}
      animate={{
        y: [100, -220],
        x: [0, xWobble, -xWobble / 2, xWobble / 3, 0],
        opacity: [0, 1, 1, 1, 0.7],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
        times: [0, 0.1, 0.5, 0.8, 1],
      }}
    >
      <BalloonSVG color1={colorPair[0]} color2={colorPair[1]} size={size} />
    </motion.div>
  );
};

const Balloons = () => {
  const balloonCount = 16;
  const balloons = useMemo(
    () => Array.from({ length: balloonCount }, (_, i) => i),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 30 }}>
      {balloons.map((i) => (
        <SingleBalloon key={i} index={i} total={balloonCount} />
      ))}
    </div>
  );
};

export default Balloons;
