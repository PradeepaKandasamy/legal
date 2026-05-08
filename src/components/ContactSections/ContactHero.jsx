import React from 'react';
import { motion } from 'framer-motion';
import JusticeScales from '../JusticeScales';
import { MessageSquare, Phone, ChevronDown, Mail } from 'lucide-react';

const ContactHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-hero-mesh">
      {/* Cinematic Office Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/80 via-transparent to-primary" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-[180px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-16 relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <MessageSquare className="text-gold w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">Secure Communication Channel</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Connect With <br />
            <span className="text-gradient-gold italic">The Experts.</span>
          </h1>

          <p className="text-xl text-white/60 max-w-xl leading-relaxed">
            Get professional legal guidance, strategic consultation, and 24/7 support through our high-security modern platform.
          </p>

          <div className="flex flex-wrap gap-6 pt-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold flex items-center gap-3"
            >
              <Phone size={20} />
              Book Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center gap-3"
            >
              <Mail size={20} />
              Start Conversation
            </motion.button>
          </div>
        </motion.div>

        {/* 3D Visual Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-[600px] hidden lg:flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gold/5 rounded-full blur-[100px]" />
          <div className="w-full h-full scale-110">
            <JusticeScales />
          </div>
          
          {/* Spotlight Effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Legal Help</span>
        <ChevronDown className="text-gold" size={24} />
      </motion.div>
    </section>
  );
};

export default ContactHero;
