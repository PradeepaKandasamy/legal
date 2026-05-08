import React from 'react';
import { motion } from 'framer-motion';
import JusticeScales from '../JusticeScales';
import { Users, ShieldCheck, ChevronDown } from 'lucide-react';

const AboutHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-hero-mesh">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/50 via-transparent to-primary" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-16 relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-gold-light">Elite Legal Excellence</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Defending Rights <br />
            Through <span className="text-gradient-gold italic">Innovation.</span>
          </h1>

          <p className="text-xl text-white/60 max-w-xl leading-relaxed">
            A modern legal platform dedicated to simplifying legal services through advanced technology, elite human expertise, and unbreakable trust.
          </p>

          <div className="flex flex-wrap gap-6 pt-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold flex items-center gap-3 group"
            >
              <Users size={20} className="group-hover:rotate-12 transition-transform" />
              Meet Our Experts
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, bg: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center gap-3"
            >
              <ShieldCheck size={20} />
              Explore Services
            </motion.button>
          </div>
        </motion.div>

        {/* 3D Visual Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 45 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="relative h-[600px] hidden lg:flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gold/5 rounded-full blur-[120px] scale-150" />
          <div className="w-full h-full">
            <JusticeScales />
          </div>
          
          {/* Floating Floating HUD elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-0 glass-card p-4 border-gold/20"
          >
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">AI Verification Active</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[9px] uppercase tracking-[0.5em]">The Journey</span>
        <ChevronDown className="text-gold" size={20} />
      </motion.div>
    </section>
  );
};

export default AboutHero;
