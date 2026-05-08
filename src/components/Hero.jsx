import React from 'react';
import { motion } from 'framer-motion';
import JusticeScales from './JusticeScales';
import { ChevronDown, Gavel, ShieldCheck, Scale as ScaleIcon } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-hero-mesh">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[150px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12 relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-white/60">The Future of Legal Excellence</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Justice Begins <br />
            With <span className="text-gradient-gold italic">Knowledge.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-xl leading-relaxed">
            Experience the next generation of legal consultation. Our platform combines elite legal expertise with advanced technology to deliver unparalleled justice.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold flex items-center gap-2"
            >
              <Gavel size={20} />
              Get Legal Help
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center gap-2"
            >
              <ShieldCheck size={20} />
              Book Consultation
            </motion.button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div>
              <p className="text-3xl font-bold text-gold">15k+</p>
              <p className="text-sm text-white/40">Cases Won</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold">98%</p>
              <p className="text-sm text-white/40">Success Rate</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gold">24/7</p>
              <p className="text-sm text-white/40">AI Support</p>
            </div>
          </div>
        </motion.div>

        {/* 3D Model Placeholder / Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 30 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-[600px] flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gold/5 rounded-full blur-[100px]" />
          <JusticeScales />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll to Explore</span>
        <ChevronDown className="text-gold" size={24} />
      </motion.div>

      {/* Decorative side text */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 vertical-text hidden lg:block">
        <span className="text-[10px] uppercase tracking-[1em] text-white/20">Elite • Integrity • Innovation</span>
      </div>
    </section>
  );
};

export default Hero;
