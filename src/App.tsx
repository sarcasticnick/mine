/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Stars, Share2, Sparkles, Send, RefreshCcw } from 'lucide-react';

const LOVE_QUOTES = [
  "In all the world, there is no heart for me like yours.",
  "I love you not because of who you are, but because of who I am when I am with you.",
  "Whatever our souls are made of, yours and mine are the same.",
  "To be your friend was all I ever wanted; to be your lover was all I ever dreamed.",
  "Grow old with me! The best is yet to be."
];

const SAD_MESSAGES_PHASES = {
  initial: [
    "Are you sure? 🥺",
    "Think again... 💔",
    "My heart is breaking! 🌹",
    "Wait, let's talk about this? 🧸",
    "Please? Just one chance? ✨",
    "Maybe you clicked by mistake? 💍"
  ],
  persistent: [
    "I'll be so lonely... 🌒",
    "But I wore my best shirt! 👔",
    "The cats will miss you too! 🐱",
    "Is it because of that one joke? 🤡",
    "I'll cook for you every day! 🍝",
    "I'll even watch that show you like! 📺",
    "Don't do this to us... 🌊",
    "My soul is weeping! ⛈️",
    "I'll stay quiet during the game! ⚽",
    "Look at these puppy eyes! 🐶",
    "Just one tiny 'Yes'? 🙏",
    "You're breaking our potential together! 🚀",
    "I have chocolate! 🍫",
    "I'll give you back the hoodie! 🧥"
  ],
  desperate: [
    "I'm starting to think you're testing me... 🧪",
    "Is this a game? Because I'm losing! 🎮",
    "My thumb is getting tired from moving this button! 🖐️",
    "Okay, now you're just being mean... 😢",
    "I'll do the dishes for a month! 🧼",
    "I'll never steal the covers again! 🛏️",
    "I'll let you choose the music in the car! 🎵",
    "I'll carry all the groceries! 🛒",
    "I'll always share my fries! 🍟",
    "Please... my heart can only take so much! ❤️‍🩹"
  ],
  ultimate: "I have waited a lifetime for someone like you, and I would wait a hundred more clicks just to see your smile. Every 'No' only makes me want to prove how much you mean to me even more. Please, let me love you the way you deserve to be loved. ❤️"
};

const CONFESSION = "From the moment our paths first crossed, my world transformed into a vibrant tapestry of shared laughter and silent understandings that only we possess. You are the melody that my heart hums in its quietest moments, the light that guides me through the deepest shadows, and the peace I find at the end of every exhausting day. Every time you smile, the stars seem to align just for us, and every word you speak is a treasure I keep locked within my soul. I admire your strength, your kindness, and the beautiful way you see the world. To love you is the greatest privilege of my life, a journey I never want to end. You are my forever, my always, and the missing piece that has finally made me whole. My love for you is boundless, growing stronger with every breath I take, and I promise to cherish, protect, and adore you for all the days of my life.";


const CELEBRATION_MESSAGES = [
  "I knew you'd say yes! You make me the happiest person alive! ❤️",
  "Our fairy tale begins now! I love you so much! 🥂",
  "My heart is full and it's all because of you! 💖",
  "Forever is a long time, and I want to spend it with you. 💍"
];

// Helper for random positions
const getRandomPos = () => ({
  x: Math.random() * 200 - 100,
  y: Math.random() * 200 - 100,
});

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'asking' | 'celebrating'>('intro');
  const [noCount, setNoCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [quoteIdx, setQuoteIdx] = useState(Math.floor(Math.random() * LOVE_QUOTES.length));
  const [showHeartPoppers, setShowHeartPoppers] = useState(false);
  
  // Floating hearts background
  const [bgHearts, setBgHearts] = useState<{ id: number; x: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate initial hearts
    const hearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 10 + 10,
    }));
    setBgHearts(hearts);
    
    // Rotate quotes on intro
    if (phase === 'intro') {
      const interval = setInterval(() => {
        setQuoteIdx((prev) => (prev + 1) % LOVE_QUOTES.length);
      }, 15000);
      return () => clearInterval(interval);
    }
  }, [phase]);

  const handleNoClick = () => {
    setNoCount(prev => prev + 1);
    // Move the button away
    const newPos = {
      x: (Math.random() - 0.5) * 300,
      y: (Math.random() - 0.5) * 300
    };
    setNoButtonPos(newPos);
  };

  const handleYesClick = () => {
    setPhase('celebrating');
    setShowHeartPoppers(true);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'A Valentine Proposal!',
          text: 'I said YES! ❤️',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard! Share the love!');
    }
  };

  const yesBtnSize = 1 + (noCount * 0.2); // grows with every "No"

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-4 selection:bg-love-red/20">
      {/* Background Hearts */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {bgHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 0.4, 0] }}
            transition={{ 
              duration: h.duration, 
              repeat: Infinity, 
              ease: "linear",
              delay: h.id * 1.5
            }}
            className="absolute text-love-red/10"
            style={{ left: `${h.x}%` }}
          >
            <Heart size={h.size} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Main Content Card */}
      <motion.div 
        layout
        className="w-full max-w-xl z-10 glass-card p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative"
      >
        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center space-y-8"
            >
              <div className="flex justify-center mb-6">
                <motion.div 
                   animate={{ scale: [1, 1.1, 1] }} 
                   transition={{ duration: 2, repeat: Infinity }}
                   className="p-4 bg-soft-rose rounded-full text-love-red shadow-inner"
                >
                  <Heart size={48} fill="currentColor" />
                </motion.div>
              </div>
              
              <div className="space-y-4">
                <h1 className="font-script text-6xl md:text-7xl mb-2 text-deep-burgundy">
                  Dear Beloved,
                </h1>
                <motion.p 
                  key={quoteIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-serif italic text-xl md:text-2xl text-deep-burgundy/80 min-h-[4rem]"
                >
                  "{LOVE_QUOTES[quoteIdx]}"
                </motion.p>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => setPhase('asking')}
                  className="group relative inline-flex items-center gap-3 px-10 py-4 bg-love-red text-white font-sans font-semibold rounded-full overflow-hidden transition-all hover:pr-12 active:scale-95 shadow-lg shadow-love-red/20"
                >
                  <span className="relative z-10 text-lg">Open My Heart</span>
                  <Stars className="w-5 h-5 transition-transform group-hover:rotate-12" />
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform bg-linear-to-r from-transparent via-white/20 to-transparent skew-x-12 duration-500" />
                </button>
              </div>
            </motion.div>
          )}

          {phase === 'asking' && (
            <motion.div
              key="asking"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -50 }}
              className="text-center space-y-10"
            >
              <motion.h2 
                className="font-serif text-4xl md:text-5xl font-bold leading-tight"
                animate={noCount > 0 ? { x: [0, -2, 2, -2, 2, 0] } : {}}
              >
                {noCount === 0 
                  ? "Will you be my Valentine?" 
                  : "Please, will you be mine?"}
              </motion.h2>

              <div className="relative h-40 flex items-center justify-center gap-6">
                <motion.button
                  onClick={handleYesClick}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{ scale: yesBtnSize }}
                  className="z-20 px-12 py-5 bg-love-red text-white font-sans text-xl font-bold rounded-2xl shadow-xl shadow-love-red/30 hover:bg-deep-burgundy transition-colors flex items-center gap-2"
                >
                  <Heart fill="currentColor" size={24} /> YES!
                </motion.button>

                <motion.button
                  onClick={handleNoClick}
                  animate={{ 
                    x: noButtonPos.x, 
                    y: noButtonPos.y,
                    rotate: noCount > 3 ? [0, 5, -5, 0] : 0
                  }}
                  transition={{ 
                    x: { type: "spring", stiffness: 300, damping: 20 },
                    y: { type: "spring", stiffness: 300, damping: 20 },
                    rotate: { duration: 0.4, times: [0, 0.2, 0.8, 1] }
                  }}
                  className="px-8 py-4 bg-white/50 border-2 border-love-red/20 text-love-red/60 font-sans text-lg font-medium rounded-xl hover:bg-white transition-colors"
                >
                  No?
                </motion.button>
              </div>

              {noCount > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 px-4"
                >
                  <p className="text-3xl">{noCount > 80 ? "💖" : "😞"}</p>
                  <p className="font-serif italic text-deep-burgundy/70 leading-relaxed text-sm md:text-base">
                    {(() => {
                      if (noCount >= 101) return SAD_MESSAGES_PHASES.ultimate;
                      if (noCount > 50) return SAD_MESSAGES_PHASES.desperate[(noCount - 51) % SAD_MESSAGES_PHASES.desperate.length];
                      if (noCount > 20) return SAD_MESSAGES_PHASES.persistent[(noCount - 21) % SAD_MESSAGES_PHASES.persistent.length];
                      return SAD_MESSAGES_PHASES.initial[(noCount - 1) % SAD_MESSAGES_PHASES.initial.length];
                    })()}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          {phase === 'celebrating' && (
            <motion.div
              key="celebrating"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 py-4"
            >
              <div className="flex justify-center -mb-4">
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Stars size={64} className="text-love-red" />
                </motion.div>
              </div>

              <div className="space-y-6">
                <h2 className="font-script text-7xl text-love-red">Yay! ❤️</h2>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8, duration: 2 }}
                  className="font-serif text-lg leading-relaxed text-deep-burgundy/90 text-justify italic"
                >
                  {CONFESSION}
                </motion.p>
              </div>

              {/* Heart Poppers Simulation */}
              <div className="flex justify-center gap-4 py-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ y: 0, opacity: 1 }}
                    animate={{ y: -200, opacity: 0, scale: 1.5 }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: i * 0.4,
                      ease: "easeOut"
                    }}
                    className="text-love-red"
                  >
                    <Heart fill="currentColor" size={32} />
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col gap-4 items-center">
                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 px-8 py-4 bg-green-500 text-white rounded-full font-bold shadow-lg hover:bg-green-600 transition-all shadow-green-500/20 active:scale-95"
                >
                  <Share2 size={20} /> Share Our Joy
                </button>
                
                <button
                  onClick={() => {
                    setPhase('intro');
                    setNoCount(0);
                    setNoButtonPos({ x: 0, y: 0 });
                  }}
                  className="flex items-center gap-2 text-deep-burgundy/40 hover:text-deep-burgundy text-sm font-medium transition-colors"
                >
                  <RefreshCcw size={14} /> Restart
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative corner elements */}
        <div className="absolute top-6 left-6 text-love-red/10 animate-pulse">
           <Sparkles size={32} />
        </div>
        <div className="absolute bottom-6 right-6 text-love-red/10 animate-float">
           <Heart size={32} />
        </div>
      </motion.div>

      {/* Love sparkles cursor trail could be added but let's stick to this base */}
      <div className="fixed bottom-4 left-0 right-0 text-center pointer-events-none opacity-20">
        <p className="font-script text-2xl italic">Made with Love for our Valentine</p>
      </div>
    </div>
  );
}
