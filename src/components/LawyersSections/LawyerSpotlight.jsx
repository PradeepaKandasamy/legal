import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Briefcase, FileText, Play, ArrowRight, Shield } from 'lucide-react';

const spotlightData = [
  {
    id: 'marcus',
    name: 'Marcus Thorne',
    role: 'Managing Director',
    bio: 'Lead strategist for high-value corporate litigation and international arbitration with over 20 years of courtroom mastery.',
    bg: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1600',
    color: 'from-blue-900/40',
    stats: { cases: '250+', success: '100%', years: '22' }
  },
  {
    id: 'sarah',
    name: 'Sarah Montgomery',
    role: 'Senior M&A Partner',
    bio: 'Expert in multi-billion dollar mergers and intellectual property frameworks for Fortune 500 tech giants.',
    bg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600',
    color: 'from-gold-900/40',
    stats: { cases: '180+', success: '99%', years: '15' }
  },
  {
    id: 'julian',
    name: 'Julian Vance',
    role: 'Cyber-Crime Expert',
    bio: 'Leading defender against sophisticated digital threats, data privacy litigation, and sovereign state-sponsored cyber attacks.',
    bg: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600',
    color: 'from-emerald-900/40',
    stats: { cases: '120+', success: '97%', years: '10' }
  }
];

const LawyerSpotlight = () => {
  const [active, setActive] = useState(spotlightData[0]);

  return (
    <section className="py-32 min-h-screen relative flex items-center overflow-hidden">
      {/* Dynamic Background */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 z-0"
        >
          <img src={active.bg} alt="Background" className="w-full h-full object-cover grayscale opacity-20" />
          <div className={`absolute inset-0 bg-gradient-to-r ${active.color} to-primary`} />
        </motion.div>
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Content Panel */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Expert Spotlight</span>
              <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                Mastering The <br />
                <span className="text-gradient-gold">Art of Law.</span>
              </h2>
            </div>

            <div className="space-y-8">
              {spotlightData.map((lawyer) => (
                <button
                  key={lawyer.id}
                  onClick={() => setActive(lawyer)}
                  className={`flex items-center gap-8 p-8 rounded-[32px] border transition-all duration-500 w-full text-left group ${
                    active.id === lawyer.id 
                    ? 'bg-white/10 border-gold shadow-gold-glow' 
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="text-gold opacity-40 group-hover:opacity-100 transition-opacity">
                    <Briefcase size={32} />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold">{lawyer.name}</h4>
                    {active.id === lawyer.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 space-y-4"
                      >
                        <p className="text-white/60 text-sm leading-relaxed">{lawyer.bio}</p>
                        <div className="flex gap-6 pt-2">
                          <div className="flex items-center gap-2 text-gold">
                            <Award size={16} />
                            <span className="text-xs font-bold">{lawyer.stats.success} Success</span>
                          </div>
                          <div className="flex items-center gap-2 text-white/40">
                            <Shield size={16} />
                            <span className="text-xs font-bold">{lawyer.stats.years} Years Exp.</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Visual Panel */}
          <div className="relative aspect-[4/5]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.1, y: -30 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full glass-card p-4 rounded-[48px] border-white/20 relative overflow-hidden"
              >
                <img src={active.bg} alt={active.name} className="w-full h-full object-cover rounded-[36px] grayscale hover:grayscale-0 transition-all duration-1000" />
                
                {/* HUD Statistics Overlay */}
                <div className="absolute top-10 left-10 space-y-4">
                  <div className="glass-card p-4 border-gold/20 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center text-primary">
                      <FileText size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Active Cases</p>
                      <p className="text-xl font-bold">{active.stats.cases}</p>
                    </div>
                  </div>
                </div>

                {/* Video Play Trigger */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gold/90 text-primary flex items-center justify-center shadow-gold-glow group"
                >
                  <Play size={32} className="fill-primary" />
                </motion.button>

                <div className="absolute bottom-10 left-10 right-10 glass-card p-8 border-gold/40 flex justify-between items-center backdrop-blur-3xl">
                  <div>
                    <h4 className="text-3xl font-bold mb-1">{active.name}</h4>
                    <p className="text-gold font-bold uppercase tracking-[0.2em] text-xs">Video Introduction Available</p>
                  </div>
                  <div className="w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center text-gold group cursor-pointer hover:bg-gold hover:text-primary transition-all">
                    <ArrowRight size={24} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LawyerSpotlight;
