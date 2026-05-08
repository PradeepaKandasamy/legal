import React from 'react';
import { motion } from 'framer-motion';
import { Scale, Shield, Award, Landmark } from 'lucide-react';

const portraits = [
  { name: 'Sarah M.', role: 'Corporate', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' },
  { name: 'Marcus T.', role: 'Managing', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400' },
  { name: 'Elena R.', role: 'Digital', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400' },
  { name: 'Julian V.', role: 'Cyber', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400' },
  { name: 'Arthur P.', role: 'Family', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' }
];

const HallOfJustice = () => {
  return (
    <section className="py-40 bg-navy-900 relative overflow-hidden">
      {/* Cinematic Hallway Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary via-transparent to-primary" />
        <div className="flex justify-between w-full h-full opacity-5 pointer-events-none">
          <Landmark size={800} className="text-gold -translate-x-1/2" />
          <Landmark size={800} className="text-gold translate-x-1/2" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-32 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Legacy of Excellence</span>
          <h2 className="text-5xl md:text-7xl font-bold">Hall of <span className="text-gradient-gold">Justice.</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto italic">
            "A tradition of winning, built on a foundation of unshakeable integrity."
          </p>
        </div>

        <div className="relative h-[400px] flex items-center justify-center">
          {/* Floating Portraits */}
          {portraits.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5, x: (i - 2) * 200 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -20, scale: 1.1 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="absolute group cursor-pointer"
              style={{ left: `calc(50% + ${(i - 2) * 220}px)`, marginLeft: '-100px' }}
            >
              <div className="relative">
                <div className="w-48 h-64 rounded-2xl overflow-hidden border border-white/10 group-hover:border-gold/50 transition-all duration-500 shadow-2xl grayscale group-hover:grayscale-0">
                  <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
                </div>
                
                {/* Info Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-center transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <p className="text-white font-bold text-lg">{p.name}</p>
                  <p className="text-gold text-[10px] uppercase tracking-widest font-bold">{p.role}</p>
                </div>

                {/* Light Trail Animation */}
                <motion.div
                  animate={{ 
                    opacity: [0, 1, 0],
                    y: [-20, 20],
                  }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                  className="absolute -right-2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold to-transparent"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cinematic HUD elements at the bottom */}
        <div className="mt-32 flex justify-center gap-12 text-white/20">
          <div className="flex items-center gap-2">
            <Scale size={20} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Balanced Justice</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={20} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Client Protection</span>
          </div>
          <div className="flex items-center gap-2">
            <Award size={20} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Elite Recognition</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HallOfJustice;
