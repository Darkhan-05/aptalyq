import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CheckCircle, XCircle, X } from 'lucide-react';

const RSVP = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [responseType, setResponseType] = useState(null); // 'accept' or 'decline'

  const handleAccept = () => {
    setResponseType('accept');
    setModalOpen(true);
    triggerConfetti();
  };

  const handleDecline = () => {
    setResponseType('decline');
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const triggerConfetti = () => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const random = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
  };

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center relative z-10">
      <div className="max-w-2xl w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold mb-8 text-white"
        >
          Қатысуыңызды растаңыз
        </motion.h2>

        <p className="text-gray-300 mb-12 text-lg">
          Сіздің қатысуыңыз біз үшін маңызды! Өтініш, төмендегі батырмалардың бірін таңдаңыз.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAccept}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-neon-purple to-purple-600 text-white font-bold text-lg shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] transition-shadow cursor-pointer"
            >
                Қатысамын
            </motion.button>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDecline}
                className="px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-lg border border-white/10 hover:bg-white/20 transition-colors cursor-pointer"
            >
                Өкінішке орай, келе алмаймын
            </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <Modal type={responseType} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
};

const Modal = ({ type, onClose }) => {
    const isAccept = type === 'accept';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-deep-sea border border-white/20 p-8 rounded-3xl max-w-md w-full text-center relative shadow-2xl"
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer">
                    <X size={24} />
                </button>

                <div className="flex justify-center mb-6">
                    {isAccept ? (
                        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                            <CheckCircle size={48} />
                        </div>
                    ) : (
                        <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                             <XCircle size={48} />
                        </div>
                    )}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                    {isAccept ? "Рахмет! Күтеміз!" : "Түсінеміз"}
                </h3>

                <p className="text-gray-300">
                    {isAccept
                        ? "Сіздің жауабыңыз қабылданды. Апталықта кездескенше!"
                        : "Сіздің қатыса алмайтыныңызға өкініштіміз. Келесі жолы міндетті түрде күтеміз!"}
                </p>

                <button
                    onClick={onClose}
                    className="mt-8 px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors cursor-pointer"
                >
                    Жабу
                </button>
            </motion.div>
        </motion.div>
    );
};

export default RSVP;
