import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Sparkles } from 'lucide-react';

const MissionVision = () => {
  return (
    <section className="py-32 bg-navy-900 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative aspect-square flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 to-transparent rounded-3xl rotate-6" />
          <div className="absolute inset-0 border border-white/10 rounded-3xl -rotate-3" />
          <div className="relative z-10 glass-card p-4 rounded-3xl border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800" 
              alt="Law Statue" 
              className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            {/* Holographic HUD Overlay */}
            <div className="absolute bottom-10 left-10 glass-card p-4 border-gold/40 animate-bounce">
              <Sparkles className="text-gold mb-2" size={20} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Ethical AI Certified</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Purpose & Future</span>
            <h2 className="text-4xl md:text-5xl font-bold">Driven by <span className="text-gradient-gold">Principle.</span></h2>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="group glass-card p-10 space-y-6 hover:border-gold/50 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
              <Target className="text-gold group-hover:text-primary transition-colors" size={32} />
            </div>
            <h3 className="text-2xl font-bold">Our Mission</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              To make elite legal services accessible, transparent, and technologically advanced for everyone, regardless of geographical or financial complexity.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="group glass-card p-10 space-y-6 hover:border-gold/50 transition-colors"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-gold transition-colors">
              <Eye className="text-gold group-hover:text-primary transition-colors" size={32} />
            </div>
            <h3 className="text-2xl font-bold">Our Vision</h3>
            <p className="text-white/60 leading-relaxed text-lg">
              To become the world's leading digital legal ecosystem, seamlessly combining unparalleled human expertise with AI-powered innovation.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
