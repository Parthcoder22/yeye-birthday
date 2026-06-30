import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CakeSlice = ({ offset, delay }) => (
  <motion.div
    className="absolute"
    style={{ bottom: 0, left: '50%' }}
    initial={{ x: '-50%', y: 0, rotate: 0 }}
    animate={{ x: `calc(-50% + ${offset}px)`, y: offset > 0 ? -20 : -20, rotate: offset > 0 ? 15 : -15 }}
    transition={{ delay, duration: 0.6, type: 'spring', stiffness: 200 }}
  >
    <svg width="80" height="70" viewBox="0 0 80 70">
      <polygon points="40,5 5,65 75,65" fill="#E91E8C" stroke="#C2185B" strokeWidth="2" />
      <polygon points="40,5 5,65 75,65" fill="url(#cakeGrad)" />
      <defs>
        <linearGradient id="cakeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF80AB" />
          <stop offset="100%" stopColor="#C2185B" />
        </linearGradient>
      </defs>
      <line x1="5" y1="65" x2="75" y2="65" stroke="white" strokeWidth="4" />
    </svg>
  </motion.div>
);

const ConfettiPiece = ({ x, y, color, delay, rotation }) => (
  <motion.div
    className="absolute rounded-sm"
    style={{ width: 8, height: 12, backgroundColor: color, top: '40%', left: '50%' }}
    initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
    animate={{
      x: x,
      y: y,
      opacity: [1, 1, 0],
      rotate: rotation,
      scale: [1, 1.2, 0.5],
    }}
    transition={{ delay, duration: 1.2, ease: 'easeOut' }}
  />
);

const CONFETTI_COLORS = ['#FF1493', '#FFD700', '#00CED1', '#FF69B4', '#7B68EE', '#FF6347', '#32CD32', '#FF4500'];

const Cake = () => {
  const [clicked, setClicked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const confettiPieces = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 300,
    y: -(Math.random() * 250 + 50),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    delay: Math.random() * 0.3,
    rotation: Math.random() * 720 - 360,
  }));

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);
  };

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center cursor-pointer select-none"
      initial={{ scale: 0.5, y: 200, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 18, duration: 0.8 }}
      onClick={handleClick}
      title="Click to cut the cake!"
    >
      {/* Confetti burst */}
      <AnimatePresence>
        {showConfetti && confettiPieces.map((p) => (
          <ConfettiPiece key={p.id} {...p} />
        ))}
      </AnimatePresence>

      {/* Cake body */}
      <motion.div
        className="relative"
        animate={clicked ? { scale: [1, 1.1, 0.95], rotate: [0, -5, 5, 0] } : { scale: [1, 1.03, 1] }}
        transition={clicked
          ? { duration: 0.5, ease: 'easeInOut' }
          : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <svg width="200" height="220" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="plateGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5e6d0" />
              <stop offset="100%" stopColor="#e8d0b0" />
            </linearGradient>
            <linearGradient id="cake1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF80AB" />
              <stop offset="100%" stopColor="#FF1493" />
            </linearGradient>
            <linearGradient id="cake2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFD6E7" />
              <stop offset="100%" stopColor="#FFB3D1" />
            </linearGradient>
            <linearGradient id="cake3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4FA0" />
              <stop offset="100%" stopColor="#CC0066" />
            </linearGradient>
            <linearGradient id="frostingGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="white" />
              <stop offset="100%" stopColor="#FFE0F0" />
            </linearGradient>
          </defs>

          {/* Plate */}
          <ellipse cx="100" cy="208" rx="90" ry="10" fill="url(#plateGrad)" />

          {/* Bottom tier */}
          <rect x="25" y="150" width="150" height="58" rx="6" fill="url(#cake1)" />
          {/* Frosting drips bottom */}
          <path d="M25 158 Q35 168 45 158 Q55 168 65 158 Q75 168 85 158 Q95 168 105 158 Q115 168 125 158 Q135 168 145 158 Q155 168 165 158 Q175 168 175 158" stroke="white" strokeWidth="4" fill="none" opacity="0.7" />
          <text x="60" y="185" fontSize="13" fill="white" fontFamily="Nunito" fontWeight="bold" opacity="0.9">Happy Birthday! 🎉</text>

          {/* Middle tier */}
          <rect x="42" y="98" width="116" height="54" rx="6" fill="url(#cake2)" />
          {/* Frosting drips mid */}
          <path d="M42 106 Q52 116 62 106 Q72 116 82 106 Q92 116 102 106 Q112 116 122 106 Q132 116 142 106 Q152 116 158 106" stroke="white" strokeWidth="4" fill="none" opacity="0.7" />
          {/* Sprinkles */}
          {[50, 65, 80, 95, 110, 125, 140].map((x, i) => (
            <rect key={i} x={x} y={118 + (i % 2) * 8} width="6" height="3" rx="1.5"
              fill={['#FF1493', '#FFD700', '#00CED1', '#7B68EE', '#FF6347', '#32CD32', '#FF69B4'][i]}
              transform={`rotate(${i * 30} ${x + 3} ${120 + (i % 2) * 8})`}
            />
          ))}

          {/* Top tier */}
          <rect x="62" y="52" width="76" height="48" rx="6" fill="url(#cake3)" />
          {/* Frosting top */}
          <path d="M62 62 Q72 72 82 62 Q92 72 102 62 Q112 72 122 62 Q132 72 138 62" stroke="white" strokeWidth="4" fill="none" opacity="0.8" />

          {/* Frosting between layers */}
          <rect x="22" y="147" width="156" height="6" rx="3" fill="url(#frostingGrad)" />
          <rect x="39" y="95" width="122" height="6" rx="3" fill="url(#frostingGrad)" />
          <rect x="59" y="49" width="82" height="6" rx="3" fill="url(#frostingGrad)" />

          {/* Candles */}
          {[80, 95, 110, 120].map((x, i) => (
            <g key={i}>
              <rect x={x - 3} y={22 + i % 2 * 6} width="6" height={20 + i % 2 * 4}
                fill={['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF8B94'][i]} rx="2" />
              {/* Flame */}
              <motion.ellipse
                cx={x}
                cy={20 + i % 2 * 6}
                rx={4}
                ry={6}
                fill="#FFD700"
                animate={{ scaleY: [1, 1.3, 0.8, 1.2, 1], scaleX: [1, 0.8, 1.1, 0.9, 1] }}
                transition={{ duration: 0.5 + i * 0.1, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.ellipse
                cx={x}
                cy={20 + i % 2 * 6}
                rx={2}
                ry={3.5}
                fill="#FF6B00"
                animate={{ scaleY: [1, 1.4, 0.7, 1.3, 1], scaleX: [1, 0.7, 1.2, 0.8, 1] }}
                transition={{ duration: 0.4 + i * 0.1, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
              />
            </g>
          ))}

          {/* Stars decoration */}
          {['★', '✦', '✧'].map((star, i) => (
            <motion.text
              key={i}
              x={30 + i * 70}
              y={45}
              fontSize="14"
              fill="#FFD700"
              textAnchor="middle"
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
            >
              {star}
            </motion.text>
          ))}
        </svg>
      </motion.div>

      {/* Click hint */}
      <AnimatePresence>
        {!clicked && (
          <motion.p
            className="text-pink-700 font-nunito font-bold text-sm mt-2 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          >
            🎂 Tap the cake to cut it! 🎂
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {clicked && (
          <motion.p
            className="text-pink-700 font-nunito font-extrabold text-lg mt-2 text-center shimmer-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            🎉 Happy Birthday YeYe! 🎉
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Cake;
