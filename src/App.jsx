import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Balloons from './Balloons';
import Cake from './Cake';
import BirthdayBanner from './BirthdayBanner';
import PhotoWall from './PhotoWall';
import UPBEAT_MUSIC_URL from "./songs/birthday.mp3"
import EMOTIONAL_MUSIC_URL from "./songs/tyhm.mp3"


// ─── Audio URLs ───────────────────────────────────────────────────────────────
// const UPBEAT_MUSIC_URL = birthday;
// const EMOTIONAL_MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3';

// ─── Landing Sequence Messages ────────────────────────────────────────────────
const LANDING_MESSAGES = [
  { id: 0, text: "It's Your Special Day YeYe! 🎉", emoji: "🌟" },
  { id: 1, text: "You are special to me! 💕", emoji: "💖" },
  { id: 2, text: "Do you wanna see what I made? 🎁", emoji: "🎊" },
  { id: 3, text: "Have a look at it, brother! 👀", emoji: "🥳" },
];

// ─── Step Buttons ─────────────────────────────────────────────────────────────
const STEP_BUTTONS = [
  { step: 1, label: '💡 Light On', emoji: '💡' },
  { step: 2, label: '🎵 Play Music', emoji: '🎵' },
  { step: 3, label: '🎀 Decorate', emoji: '🎀' },
  { step: 4, label: '🎈 Fly the Balloons', emoji: '🎈' },
  { step: 5, label: "🎂 Let's Cut the Cake Bro", emoji: '🎂' },
  { step: 6, label: '💌 Well, I Have a Message for You Bro', emoji: '💌' },
];

// ─── Heart Background Pattern ─────────────────────────────────────────────────
const HeartPattern = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
    {Array.from({ length: 20 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute text-pink-300 select-none"
        style={{
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          fontSize: `${12 + Math.random() * 20}px`,
          opacity: 0.2 + Math.random() * 0.2,
        }}
        animate={{
          y: [0, -15, 0],
          rotate: [0, 10, -10, 0],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 4 + Math.random() * 4,
          repeat: Infinity,
          delay: Math.random() * 4,
          ease: 'easeInOut',
        }}
      >
        ♥
      </motion.div>
    ))}
  </div>
);

// ─── Landing Sequence ─────────────────────────────────────────────────────────
const LandingSequence = ({ onComplete }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (messageIndex < LANDING_MESSAGES.length) {
      const timer = setTimeout(() => {
        setMessageIndex((prev) => prev + 1);
      }, 2500);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowButton(true), 400);
      return () => clearTimeout(timer);
    }
  }, [messageIndex]);

  const currentMsg =
    messageIndex < LANDING_MESSAGES.length ? LANDING_MESSAGES[messageIndex] : null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center heart-bg" style={{ zIndex: 100 }}>
      <HeartPattern />

      {/* Title */}
      <motion.div
        className="mb-12 text-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-6xl mb-4">🎂</div>
        <motion.h1
          className="font-pacifico text-pink-700 text-3xl md:text-5xl drop-shadow-lg"
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ textShadow: '0 2px 20px rgba(255,20,147,0.3)' }}
        >
          Happy Birthday,Uday!
        </motion.h1>
      </motion.div>

      {/* Message display */}
      <div className="relative h-32 flex items-center justify-center w-full px-6">
        <AnimatePresence mode="wait">
          {currentMsg && (
            <motion.div
              key={currentMsg.id}
              className="glass-card px-8 py-6 text-center max-w-md mx-auto"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.9 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              <div className="text-4xl mb-3">{currentMsg.emoji}</div>
              <p className="font-nunito text-pink-800 text-xl md:text-2xl font-bold">
                {currentMsg.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="flex gap-2 mt-8">
        {LANDING_MESSAGES.map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full"
            style={{
              width: 10,
              height: 10,
              background: i < messageIndex ? '#FF1493' : 'rgba(255,20,147,0.3)',
            }}
            animate={{ scale: i === messageIndex - 1 ? [1, 1.4, 1] : 1 }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>

      {/* Start button */}
      <AnimatePresence>
        {showButton && (
          <motion.button
            id="start-btn"
            className="mt-12 btn-glow font-nunito font-extrabold text-white text-xl px-10 py-4 rounded-full"
            style={{
              background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
              border: '2px solid rgba(255,255,255,0.4)',
            }}
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={onComplete}
          >
            🎉 Start the Celebration! 🎉
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating sparkles */}
      {['✨', '💫', '⭐', '🌟'].map((s, i) => (
        <motion.span
          key={i}
          className="fixed text-2xl pointer-events-none"
          style={{ top: `${15 + i * 20}%`, right: '8%' }}
          animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5], rotate: [0, 20, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 }}
        >
          {s}
        </motion.span>
      ))}
      {['💕', '💖', '❤️', '🌸'].map((s, i) => (
        <motion.span
          key={i}
          className="fixed text-2xl pointer-events-none"
          style={{ top: `${15 + i * 20}%`, left: '8%' }}
          animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5], rotate: [0, -20, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.5 + 0.3 }}
        >
          {s}
        </motion.span>
      ))}
    </div>
  );
};

// ─── Step Button ──────────────────────────────────────────────────────────────
const StepButton = ({ label, onClick, visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.button
        className="btn-glow font-nunito font-extrabold text-white text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-full"
        style={{
          background: 'linear-gradient(135deg, #FF1493, #C71585)',
          border: '2px solid rgba(255,255,255,0.35)',
          backdropFilter: 'blur(8px)',
        }}
        initial={{ opacity: 0, y: 60, scale: 0.7 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -20, scale: 0.8 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        onClick={onClick}
      >
        {label}
      </motion.button>
    )}
  </AnimatePresence>
);

// ─── Main App ─────────────────────────────────────────────────────────────────
const App = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [overlayOpacity, setOverlayOpacity] = useState(0.92);
  const [showBanner, setShowBanner] = useState(false);
  const [showBalloons, setShowBalloons] = useState(false);
  const [showCake, setShowCake] = useState(false);
  const [showPhotoWall, setShowPhotoWall] = useState(false);
  const audioRef = useRef(null);

  // executeStep runs the side-effect for step N, then moves currentStep to N+1
  const executeStep = useCallback((step) => {
    switch (step) {
      case 1:
        // "Light On" – fade the dark overlay away
        setOverlayOpacity(0);
        break;

      case 2:
        // "Play Music" – start upbeat track
        if (!audioRef.current) {
          audioRef.current = new Audio(UPBEAT_MUSIC_URL);
          audioRef.current.loop = true;
          audioRef.current.volume = 0.5;
        }
        audioRef.current.play().catch(() => {});
        break;

      case 3:
        // "Decorate" – drop the birthday banner
        setShowBanner(true);
        break;

      case 4:
        // "Fly the Balloons" – render balloon swarm
        setShowBalloons(true);
        break;

      case 5:
        // "Cut the Cake" – slide cake in
        setShowCake(true);
        break;

      case 6:
        // "Message" – switch music and show photo wall
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
        {
          const emotional = new Audio(EMOTIONAL_MUSIC_URL);
          emotional.loop = true;
          emotional.volume = 0.5;
          emotional.play().catch(() => {});
          audioRef.current = emotional;
          audioRef.current.currentTime = 58;
        }
        setShowCake(false);
        setShowBalloons(false);
        setShowPhotoWall(true);
        break;

      default:
        break;
    }

    // After executing this step's effect, advance to show the next button
    if (step < 6) {
      setCurrentStep(step + 1);
    }
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  // ── Landing Sequence (Step 0) ──
  if (currentStep === 0) {
    return <LandingSequence onComplete={() => setCurrentStep(1)} />;
  }

  // ── Photo Wall (Step 6) ──
  if (showPhotoWall) {
    return <PhotoWall />;
  }

  // ── Interactive Stage (Steps 1–5) ──
  return (
    <div className="fixed inset-0 overflow-hidden heart-bg" style={{ zIndex: 1 }}>
      <HeartPattern />

      {/* Dark overlay that fades out on Step 1 */}
      <motion.div
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 50, backgroundColor: '#0d0d1a' }}
        animate={{ opacity: overlayOpacity }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      {/* Birthday Banner */}
      {showBanner && <BirthdayBanner />}

      {/* Balloons */}
      {showBalloons && <Balloons />}

      {/* Cake */}
      <AnimatePresence>
        {showCake && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center pointer-events-auto"
            style={{ zIndex: 55 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Cake />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title text (visible once lights are on) */}
      <AnimatePresence>
        {currentStep >= 1 && overlayOpacity < 0.5 && (
          <motion.div
            className="fixed top-0 left-0 right-0 flex justify-center pt-4 md:pt-6"
            style={{ zIndex: 60 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            {!showBanner && (
              <h2 className="font-pacifico text-pink-700 text-2xl md:text-4xl drop-shadow-lg"
                style={{ textShadow: '0 2px 20px rgba(255,20,147,0.4)' }}>
                🎂 YeYe's Birthday! 🎂
              </h2>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Action Buttons */}
      <div
        className="fixed bottom-0 left-0 right-0 flex justify-center pb-8 px-4"
        style={{ zIndex: 80 }}
      >
        <div className="flex flex-col gap-3 items-center">
          {STEP_BUTTONS.map(({ step, label }) => (
            <StepButton
              key={step}
              label={label}
              visible={currentStep === step}
              onClick={() => executeStep(step)}
            />
          ))}
        </div>
      </div>

      {/* Step progress indicator */}
      <div className="fixed top-4 right-4 flex gap-1.5" style={{ zIndex: 90 }}>
        {STEP_BUTTONS.map(({ step }) => (
          <motion.div
            key={step}
            className="rounded-full"
            style={{
              width: 8,
              height: 8,
              background: step <= currentStep
                ? 'linear-gradient(135deg, #FF1493, #FF69B4)'
                : 'rgba(255,20,147,0.25)',
            }}
            animate={{ scale: step === currentStep ? [1, 1.4, 1] : 1 }}
            transition={{ duration: 0.6, repeat: step === currentStep ? Infinity : 0 }}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
