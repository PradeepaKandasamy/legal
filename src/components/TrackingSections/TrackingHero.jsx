import React from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, FileUp, Shield, Activity, ChevronDown } from 'lucide-react';

const TrackingHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-hero-mesh">
      {/* Cinematic Command Center Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/80 via-transparent to-primary" />
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        
        {/* Holographic Digital HUD elements */}
        <div className="absolute top-1/4 left-10 w-64 h-64 border border-blue-500/10 rounded-full animate-spin-slow opacity-20" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-gold/10 rounded-full animate-reverse-spin opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-16 relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-xl">
            <Activity className="text-blue-400 w-4 h-4 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-blue-400">Live Legal Ops Tracking</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold leading-tight">
            Legal Command <br />
            <span className="text-gradient-gold italic">Center.</span>
          </h1>

          <p className="text-xl text-white/60 max-w-xl leading-relaxed">
            Securely monitor case progress, legal updates, documentation, and partner communications from one intelligent, real-time dashboard.
          </p>

          <div className="flex flex-wrap gap-6 pt-6">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212, 175, 55, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold flex items-center gap-3"
            >
              <LayoutDashboard size={20} />
              View Dashboard
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline flex items-center gap-3"
            >
              <FileUp size={20} />
              Upload Documents
            </motion.button>
          </div>
        </motion.div>

        {/* Futuristic Visual Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative h-[600px] hidden lg:flex items-center justify-center"
        >
          {/* Holographic Dashboard Cards */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-0 w-80 glass-card p-6 border-blue-500/30 backdrop-blur-3xl shadow-blue-glow rotate-3"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest">Active Status</span>
              <Shield size={16} className="text-blue-400" />
            </div>
            <div className="space-y-4">
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[78%] bg-blue-500" />
              </div>
              <p className="text-2xl font-bold">Case #LX-8892</p>
              <p className="text-white/40 text-xs font-medium">Phase: Final Evidence Review</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 left-0 w-80 glass-card p-6 border-gold/30 backdrop-blur-3xl shadow-gold-glow -rotate-3"
          >
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Upcoming Hearing</span>
              <Activity size={16} className="text-gold" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold">May 15, 2026</p>
              <p className="text-white/40 text-xs font-medium">Courtroom 4B • 10:00 AM</p>
            </div>
          </motion.div>

          <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-[120px]" />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Command Center</span>
        <ChevronDown className="text-blue-400" size={24} />
      </motion.div>
    </section>
  );
};

export default TrackingHero;
