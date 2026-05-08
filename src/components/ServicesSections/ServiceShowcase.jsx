import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, Shield, Landmark, Briefcase, Sparkles, ArrowRight } from 'lucide-react';

const showcaseData = [
  {
    id: 'criminal',
    title: 'Criminal Law',
    icon: Gavel,
    bg: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1600',
    color: 'from-red-900/40',
    details: 'Our criminal defense team specializes in high-stakes litigation, protecting fundamental rights with strategic precision.'
  },
  {
    id: 'cyber',
    title: 'Cyber Crime',
    icon: Shield,
    bg: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600',
    color: 'from-emerald-900/40',
    details: 'Navigating the digital frontier. We provide legal infrastructure for data privacy, breach response, and cyber-litigation.'
  },
  {
    id: 'corporate',
    title: 'Corporate Law',
    icon: Briefcase,
    bg: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600',
    color: 'from-blue-900/40',
    details: 'Empowering global enterprises with strategic M&A counsel, governance frameworks, and international compliance.'
  },
  {
    id: 'property',
    title: 'Property Law',
    icon: Landmark,
    bg: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80&w=1600',
    color: 'from-purple-900/40',
    details: 'Luxury real estate legalities. We handle high-value transactions, land disputes, and urban development zoning.'
  }
];

const ServiceShowcase = () => {
  const [activeTab, setActiveTab] = useState(showcaseData[0]);

  return (
    <section className="py-32 relative min-h-[800px] flex items-center overflow-hidden">
      {/* Dynamic Background Image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <img src={activeTab.bg} alt="Background" className="w-full h-full object-cover grayscale opacity-20" />
          <div className={`absolute inset-0 bg-gradient-to-r ${activeTab.color} to-primary`} />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Information Panel */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Immersive Showcase</span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Interactive <br />
                <span className="text-gradient-gold">Environments.</span>
              </h2>
            </div>

            <div className="space-y-8">
              {showcaseData.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item)}
                  className={`flex items-center gap-6 p-6 rounded-3xl border transition-all duration-500 w-full text-left group ${
                    activeTab.id === item.id 
                    ? 'bg-white/10 border-gold shadow-gold-glow' 
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                    activeTab.id === item.id ? 'bg-gold text-primary' : 'bg-navy-800 text-gold group-hover:bg-gold group-hover:text-primary'
                  }`}>
                    <item.icon size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{item.title}</h4>
                    {activeTab.id === item.id && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-white/60 text-sm mt-2 leading-relaxed"
                      >
                        {item.details}
                      </motion.p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Visual Panel */}
          <div className="relative aspect-square">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                initial={{ opacity: 0, x: 50, rotate: 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -50, rotate: -5 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full glass-card p-4 rounded-[40px] border-white/20 relative overflow-hidden shadow-2xl"
              >
                <img src={activeTab.bg} alt={activeTab.title} className="w-full h-full object-cover rounded-[32px] grayscale hover:grayscale-0 transition-all duration-1000" />
                
                {/* HUD Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-64 h-64 border border-gold/30 rounded-full animate-spin-slow opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-gold w-12 h-12 animate-pulse" />
                  </div>
                </div>

                <div className="absolute bottom-10 left-10 right-10 glass-card p-6 border-gold/40 flex justify-between items-center">
                  <div>
                    <p className="text-[10px] font-bold text-gold uppercase tracking-[0.3em]">Specialized Environment</p>
                    <h4 className="text-2xl font-bold">{activeTab.title}</h4>
                  </div>
                  <ArrowRight className="text-gold" size={24} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceShowcase;
