import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform
} from 'framer-motion';
import { User, BookOpen, Quote } from 'lucide-react';

const TeacherSpotlight = () => {
  return (
    <section className="py-20 px-4 flex flex-col items-center justify-center relative z-10 w-full overflow-hidden">
        {/* Background gradient blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/20 blur-[120px] rounded-full pointer-events-none -z-10" />

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-5xl font-bold mb-16 text-center bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
      >
        Апталық иесі
      </motion.h2>

      <TiltCard />
    </section>
  );
};

const TiltCard = () => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-sm md:max-w-md h-[500px] rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-2xl group cursor-pointer"
    >
      <div
        style={{ transform: "translateZ(50px)", transformStyle: "preserve-3d" }}
        className="absolute inset-4 rounded-2xl flex flex-col items-center justify-center text-center p-6 bg-royal-purple/30 border border-white/10 shadow-inner"
      >
        {/* Avatar Placeholder */}
        <div
            style={{ transform: "translateZ(25px)" }}
            className="w-32 h-32 rounded-full bg-gradient-to-tr from-neon-purple to-neon-cyan p-1 mb-8 shadow-[0_0_30px_rgba(217,70,239,0.4)]"
        >
            <div className="w-full h-full rounded-full bg-deep-sea flex items-center justify-center overflow-hidden">
                {/* Replace with actual image if available, using placeholder icon for now */}
                <User size={64} className="text-white/80" />
            </div>
        </div>

        <h3 style={{ transform: "translateZ(20px)" }} className="text-3xl font-bold text-white mb-2 tracking-tight">
            Ахметова Айнұр
        </h3>
        <div style={{ transform: "translateZ(20px)" }} className="flex items-center gap-2 text-neon-cyan mb-8">
            <BookOpen size={16} />
            <span className="text-sm uppercase tracking-wider font-semibold">Математика пәні мұғалімі</span>
        </div>

        <div style={{ transform: "translateZ(30px)" }} className="relative">
            <Quote size={32} className="text-neon-purple absolute -top-6 -left-4 opacity-50" />
            <p className="text-gray-100 italic relative z-10 px-2 leading-relaxed text-lg">
                "Білім — инемен құдық қазғандай. Әр шәкірт — жарық жұлдыз."
            </p>
            <p className="text-[10px] text-gray-400 mt-4 font-mono uppercase tracking-[0.2em]">Ұстаздық ұстанымы</p>
        </div>
      </div>
    </motion.div>
  );
};

export default TeacherSpotlight;
