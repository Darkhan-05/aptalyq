import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Star, Zap, Users } from 'lucide-react';

const schedule = [
  {
    day: "Дүйсенбі",
    date: "10.02",
    time: "09:00",
    topic: "Ашылу салтанаты",
    location: "Акт залы",
  },
  {
    day: "Сейсенбі",
    date: "11.02",
    time: "10:30",
    topic: "Ашық сабақ: Геометрия ғажайыптары",
    location: "204-кабинет",
  },
  {
    day: "Сәрсенбі",
    date: "12.02",
    time: "14:00",
    topic: "Мастер-класс: Логикалық ойындар",
    location: "Коворкинг",
  },
  {
    day: "Бейсенбі",
    date: "13.02",
    time: "11:00",
    topic: "Интеллектуалды сайыс",
    location: "Акт залы",
  },
  {
    day: "Жұма",
    date: "14.02",
    time: "15:00",
    topic: "Жабылу салтанаты",
    location: "Акт залы",
  },
];

const expectations = [
  {
    icon: <Star className="w-8 h-8 text-neon-purple" />,
    title: "Қызықты сабақтар",
    desc: "Жаңа әдіс-тәсілдермен өтетін ерекше сабақтар",
  },
  {
    icon: <Users className="w-8 h-8 text-neon-cyan" />,
    title: "Тәжірибе алмасу",
    desc: "Ұстаздар мен оқушылар арасындағы еркін пікір алмасу",
  },
  {
    icon: <Zap className="w-8 h-8 text-yellow-400" />,
    title: "Интеллектуалды ойындар",
    desc: "Логика мен тапқырлықты шыңдайтын жарыстар",
  },
];

const EventInfo = () => {
  return (
    <section className="py-20 px-4 relative z-10 bg-black/20 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-16 text-center text-white"
        >
          Апталық бағдарламасы
        </motion.h2>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {schedule.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-6 rounded-2xl hover:bg-white/5 transition-colors duration-300"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                    <span className="text-neon-cyan font-bold text-lg">{item.day}</span>
                    <p className="text-gray-400 text-sm">{item.date}</p>
                </div>
                <div className="bg-white/10 px-3 py-1 rounded-full flex items-center gap-2">
                    <Clock size={14} className="text-neon-purple" />
                    <span className="text-sm font-mono">{item.time}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 line-clamp-2">{item.topic}</h3>
              <div className="flex items-center gap-2 text-gray-300">
                <MapPin size={16} className="text-neon-purple" />
                <span className="text-sm">{item.location}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* What to expect */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-gradient-to-r from-deep-sea to-royal-purple/30 p-8 md:p-12 border border-white/10"
        >
            <h3 className="text-2xl md:text-4xl font-bold text-center mb-12">Не күтесіз?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {expectations.map((exp, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="flex flex-col items-center text-center p-4"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 shadow-lg border border-white/5">
                            {exp.icon}
                        </div>
                        <h4 className="text-xl font-bold text-white mb-2">{exp.title}</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">{exp.desc}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EventInfo;
