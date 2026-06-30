import React from 'react';
import { motion } from 'framer-motion';

// Banner SVG with triangular pennants
const BannerSVG = () => (
  <svg width="100%" height="80" viewBox="0 0 800 80" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="bannerShadow">
        <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#FF1493" floodOpacity="0.3" />
      </filter>
    </defs>
    {/* The string */}
    <path d="M0 20 Q100 35 200 20 Q300 5 400 20 Q500 35 600 20 Q700 5 800 20" stroke="#C0C0C0" strokeWidth="2" fill="none" />

    {/* Triangular pennants along the string */}
    {[
      { x: 20, color: '#FF6B6B', letter: 'H' },
      { x: 100, color: '#FFD700', letter: 'A' },
      { x: 180, color: '#FF69B4', letter: 'P' },
      { x: 260, color: '#9B59B6', letter: 'P' },
      { x: 340, color: '#3498DB', letter: 'Y' },
      { x: 420, color: '#FF6B6B', letter: 'B' },
      { x: 500, color: '#2ECC71', letter: 'D' },
      { x: 580, color: '#FFD700', letter: 'A' },
      { x: 660, color: '#FF1493', letter: 'Y' },
      { x: 740, color: '#FF69B4', letter: '!' },
    ].map(({ x, color, letter }, i) => (
      <g key={i} filter="url(#bannerShadow)">
        <polygon
          points={`${x},20 ${x + 32},20 ${x + 16},72`}
          fill={color}
          opacity="0.92"
        />
        {/* Shimmer overlay */}
        <polygon
          points={`${x},20 ${x + 32},20 ${x + 16},72`}
          fill="white"
          opacity="0.12"
        />
        <text
          x={x + 16}
          y={52}
          textAnchor="middle"
          fontSize="20"
          fontWeight="900"
          fontFamily="Nunito, sans-serif"
          fill="white"
          style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
        >
          {letter}
        </text>
      </g>
    ))}
  </svg>
);

// Star garland
const StarGarland = () => (
  <div className="flex justify-around items-center px-4 py-1">
    {['⭐', '✨', '🌟', '💫', '⭐', '✨', '🌟', '💫', '⭐', '✨', '🌟'].map((star, i) => (
      <motion.span
        key={i}
        className="text-xl md:text-2xl"
        animate={{ y: [0, -5, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
      >
        {star}
      </motion.span>
    ))}
  </div>
);

const BirthdayBanner = () => {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none"
      initial={{ y: '-110%' }}
      animate={{ y: '0%' }}
      transition={{ type: 'spring', stiffness: 120, damping: 18, duration: 1.2 }}
    >
      {/* Main banner strip */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 shadow-2xl">
        <div className="overflow-hidden">
          <BannerSVG />
        </div>
        <StarGarland />
        <motion.div
          className="text-center py-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="font-pacifico text-white text-2xl md:text-3xl drop-shadow-lg" style={{ textShadow: '0 2px 10px rgba(255,20,147,0.6)' }}>
            🎉 Happy Birthday YeYe! 🎂
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BirthdayBanner;
