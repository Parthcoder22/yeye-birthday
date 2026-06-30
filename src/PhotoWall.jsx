import React from 'react';
import { motion } from 'framer-motion';
import first from "./photos/1.webp"
import sec from "./photos/2.webp"
import third from "./photos/3.jpeg"
import four from "./photos/4.jpeg"
import five from "./photos/5.jpeg"
import six from "./photos/6.jpeg"



// 3 photos on the LEFT side of the card
const LEFT_PHOTOS = [
  {
    src: five,
    caption: 'Friends Forever 💕',
    top: '8%',
    left: '17%',
    rotate: '-8deg',
  },
  {
    src: third,
    caption: 'Good Times 🌟',
    top: '38%',
    left: '12%',
    rotate: '5deg',
  },
  {
    src: sec,
    caption: 'Memories ✨',
    top: '68%',
    left: '18%',
    rotate: '-6deg',
  },
];

// 3 photos on the RIGHT side of the card
const RIGHT_PHOTOS = [
  {
    src: first,
    caption: 'Laughter 😄',
    top: '8%',
    right: '18%',
    rotate: '8deg',
  },
  {
    src: four,
    caption: 'Adventures 🚀',
    top: '38%',
    right: '12%',
    rotate: '-5deg',
  },
  {
    src: six,
    caption: 'Pure Joy 🎊',
    top: '68%',
    right: '17%',
    rotate: '7deg',
  },
];

const FALLBACK_EMOJIS = ['📸', '🎂', '🎉', '💕', '🌟', '🥳'];

// const PolaroidPhoto = ({ photo, index, delay }) => {
//   const posStyle = {
//     position: 'absolute',
//     ...(photo.top   && { top:   photo.top }),
//     ...(photo.left  && { left:  photo.left }),
//     ...(photo.right && { right: photo.right }),
//   };

//   return (
//     <motion.div
//       className="polaroid"
//       style={{
//         ...posStyle,
//         width: 160,
//         transform: `rotate(${photo.rotate})`,
//         zIndex: 5,
//       }}
//       initial={{ opacity: 0, scale: 0.5, y: 40 }}
//       animate={{ opacity: 1, scale: 1, y: 0 }}
//       transition={{ delay, type: 'spring', stiffness: 180, damping: 18 }}
//       whileHover={{ scale: 1.1, zIndex: 20, rotate: '0deg', transition: { duration: 0.25 } }}
//     >
//       <img
//         src={photo.src}
//         alt={photo.caption}
//         className="w-full object-cover"
//         style={{ height: 140, display: 'block' }}
//         onError={(e) => {
//           e.target.style.display = 'none';
//           e.target.nextSibling.style.display = 'flex';
//         }}
//       />
//       {/* Emoji fallback */}
//       <div
//         style={{
//           display: 'none',
//           height: 140,
//           background: `hsl(${index * 55}, 70%, 80%)`,
//           alignItems: 'center',
//           justifyContent: 'center',
//           fontSize: 44,
//         }}
//       >
//         {FALLBACK_EMOJIS[index % FALLBACK_EMOJIS.length]}
//       </div>
//       <p className="text-center text-gray-600 font-nunito text-xs mt-2 font-semibold leading-tight">
//         {photo.caption}
//       </p>
//     </motion.div>
//   );
// };

const PolaroidPhoto = ({ photo, index, delay }) => {
  const posStyle = {
    position: 'absolute',
    ...(photo.top && { top: photo.top }),
    ...(photo.left && { left: photo.left }),
    ...(photo.right && { right: photo.right }),
  };

  return (
    <motion.div
      className="polaroid"
      style={{
        ...posStyle,
        width: 160,
        zIndex: 5,
        // REMOVED: transform: `rotate(${photo.rotate})`
      }}
      // ADDED rotate to initial and animate
      initial={{ opacity: 0, scale: 0.5, y: 40, rotate: photo.rotate }}
      animate={{ opacity: 1, scale: 1, y: 0, rotate: photo.rotate }}
      transition={{ delay, type: 'spring', stiffness: 180, damping: 18 }}
      whileHover={{ scale: 1.1, zIndex: 20, rotate: '0deg', transition: { duration: 0.25 } }}
    >
      <img
        src={photo.src}
        alt={photo.caption}
        className="w-full object-contain"
        style={{ height: 140, display: 'block' }}
        onError={(e) => {
          e.target.style.display = 'none';
          e.target.nextSibling.style.display = 'flex';
        }}
      />
      {/* Emoji fallback */}
      <div
        style={{
          display: 'none',
          height: 140,
          background: `hsl(${index * 55}, 70%, 80%)`,
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 44,
        }}
      >
        {FALLBACK_EMOJIS[index % FALLBACK_EMOJIS.length]}
      </div>
      <p className="text-center text-gray-600 font-nunito text-xs mt-2 font-semibold leading-tight">
        {photo.caption}
      </p>
    </motion.div>
  );
};

const PhotoWall = () => {
  return (
    <motion.div
      className="fixed inset-0 overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      style={{ zIndex: 60 }}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-100 to-pink-300 heart-bg" />

      {/* ── LEFT column of 3 Polaroids ── */}
      <div className="absolute inset-0 pointer-events-auto">
        {LEFT_PHOTOS.map((photo, i) => (
          <PolaroidPhoto key={`left-${i}`} photo={photo} index={i} delay={i * 0.15} />
        ))}
      </div>

      {/* ── RIGHT column of 3 Polaroids ── */}
      <div className="absolute inset-0 pointer-events-auto">
        {RIGHT_PHOTOS.map((photo, i) => (
          <PolaroidPhoto key={`right-${i}`} photo={photo} index={i + 3} delay={i * 0.15 + 0.1} />
        ))}
      </div>

      {/* ── Central glassmorphism card ── */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ zIndex: 70, padding: '0 200px' }}
      >
        <motion.div
          className="glass-card w-full max-w-xl text-center shadow-2xl pointer-events-auto"
          style={{ padding: '32px 36px' }}
          initial={{ opacity: 0, scale: 0.8, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 150, damping: 20 }}
        >
          {/* Cake emoji */}
          <motion.div
            className="text-5xl mb-3"
            animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            🎂
          </motion.div>

          {/* Title — fully visible, no overflow */}
          <motion.h1
            className="font-pacifico text-pink-700 mb-5 shimmer-text"
            style={{
              fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
              lineHeight: 1.8,
              display: 'block',
            }}
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            Happy Birthday, YeYe! 🎉
          </motion.h1>

          {/* Message paragraphs */}
          <motion.div
            className="space-y-3 text-left"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <p className="font-nunito text-pink-900 text-sm md:text-base leading-relaxed font-semibold">
              Brother, on your special day, I want you to know how much you truly mean to me. 🌟
            </p>
            <p className="font-nunito text-pink-800 text-sm leading-relaxed">
              Life's a crazy adventure, and I'm so grateful I get to share it with you. You bring
              laughter, warmth, and a kind of magic to every moment we spend together. Whether it's
              the big celebrations or just the quiet, ordinary days — having you around makes
              everything better.
            </p>
            <p className="font-nunito text-pink-800 text-sm leading-relaxed">
              You are strong, kind, and absolutely irreplaceable. Never forget how loved you are —
              not just today, but every single day. I hope this year brings you everything you've
              ever wished for and more. 💕
            </p>
            <p className="font-nunito text-pink-900 text-sm md:text-base font-bold leading-relaxed">
              Happy Birthday, dear brother. This one's for you. 🎉🥳🎂
            </p>
          </motion.div>

          {/* Floating hearts beside card */}
          {['💖', '💕', '❤️', '💗', '💓'].map((heart, i) => (
            <motion.span
              key={i}
              className="absolute text-xl pointer-events-none"
              style={{ top: `${12 + i * 17}%`, right: '-22px' }}
              animate={{ x: [0, 8, 0], y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
            >
              {heart}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PhotoWall;
