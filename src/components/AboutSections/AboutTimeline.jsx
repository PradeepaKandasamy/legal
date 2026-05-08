import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    year: '2020',
    title: 'The Foundation',
    desc: 'LEXPRO was founded with a vision to revolutionize legal accessibility.',
    icon: '🏛️'
  },
  {
    year: '2021',
    title: 'Elite Milestone',
    desc: 'Successfully represented our first 100 corporate clients globally.',
    icon: '💎'
  },
  {
    year: '2023',
    title: 'LEXI AI Launch',
    desc: 'Introduced the world\'s first proprietary legal-trained AI assistant.',
    icon: '🤖'
  },
  {
    year: '2024',
    title: 'National Expansion',
    desc: 'Opened flagship digital offices in 12 major financial hubs.',
    icon: '🌍'
  },
  {
    year: '2026',
    title: 'Digital Justice Era',
    desc: 'Setting the global standard for modern, tech-driven legal services.',
    icon: '⚡'
  }
];

const AboutTimeline = () => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Our Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold">Evolution of <span className="text-gradient-gold">Justice.</span></h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold/30 to-transparent" />

          <div className="space-y-24">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex items-center gap-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Content */}
                <div className="flex-1 text-right">
                  <div className={`space-y-4 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <span className="text-5xl font-serif font-black text-white/5">{item.year}</span>
                    <h3 className="text-2xl font-bold text-gold">{item.title}</h3>
                    <p className="text-white/40 max-w-sm ml-auto mr-0">{item.desc}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-navy-800 border-2 border-gold flex items-center justify-center shadow-gold-glow">
                  <span className="text-xl">{item.icon}</span>
                  <div className="absolute -inset-4 bg-gold/10 rounded-full blur-xl animate-pulse" />
                </div>

                {/* Empty Space for alignment */}
                <div className="flex-1">
                  <div className={`p-8 glass-card border-white/5 opacity-40 hover:opacity-100 transition-opacity ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                    <span className="text-6xl font-black text-white/5 select-none">{item.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTimeline;
