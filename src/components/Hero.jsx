import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const [particles] = useState(() =>
    [...Array(15)].map((_, i) => ({
      id: i,
      style: {
        background: i % 2 === 0 ? 'var(--color-neon-purple)' : 'var(--color-neon-cyan)',
        width: `${Math.random() * 150 + 50}px`,
        height: `${Math.random() * 150 + 50}px`,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      },
      duration: Math.random() * 5 + 5
    }))
  );

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-deep-sea to-[#0f0518]">
      {/* Background Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full opacity-20 blur-2xl"
            style={particle.style}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="z-10 text-center px-4 relative">
         <motion.div
            className="absolute -inset-10 bg-neon-purple/20 blur-3xl -z-10 rounded-full"
            animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
         />
        <motion.h1
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-8xl font-black bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-white to-neon-cyan drop-shadow-[0_0_15px_rgba(217,70,239,0.5)] leading-tight"
        >
          Апталыққа
          <br />
          шақыру
        </motion.h1>

        <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.8, duration: 1 }}
           className="mt-6 text-xl md:text-2xl text-gray-200 font-light tracking-widest uppercase"
        >
          Білім • Ғылым • Шабыт
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-12 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <span className="text-xs tracking-[0.2em] text-gray-400 uppercase">Төмен сырғытыңыз</span>
        <ChevronDown className="w-8 h-8 text-neon-cyan drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
      </motion.div>
    </section>
  );
};

export default Hero;
