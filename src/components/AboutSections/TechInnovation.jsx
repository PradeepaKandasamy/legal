import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Shield, FileText, LayoutDashboard, Monitor } from 'lucide-react';

const TechInnovation = () => {
  return (
    <section className="py-32 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Innovation Hub</span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Where Law Meets <br />
                <span className="text-gradient-gold italic">The Future.</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Our technology stack is built on proprietary neural networks and bank-grade security protocols, ensuring that your legal journey is as efficient as it is secure.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Bot, label: 'LEXI AI Engine' },
                { icon: Shield, label: 'Quantum Vault' },
                { icon: LayoutDashboard, label: 'Smart Dashboard' },
                { icon: Monitor, label: 'Video Concierge' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-all group">
                  <item.icon size={24} className="text-gold group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Futuristic Visual */}
          <div className="relative">
            <div className="absolute inset-0 bg-gold/5 rounded-[40px] blur-[100px]" />
            
            <motion.div
              initial={{ opacity: 0, rotateY: 15 }}
              whileInView={{ opacity: 1, rotateY: 0 }}
              className="relative z-10 glass-card p-2 border-white/20 rounded-[40px] overflow-hidden"
            >
              <div className="bg-primary/50 backdrop-blur-2xl rounded-[32px] p-8 aspect-video flex flex-col justify-between">
                {/* Simulated UI Header */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20" />
                    <div className="w-3 h-3 rounded-full bg-gold/20" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-[10px] font-bold text-gold uppercase tracking-widest">
                    Live Case Feed
                  </div>
                </div>

                {/* Simulated Data */}
                <div className="space-y-6">
                  <div className="h-2 w-3/4 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ x: ['-100%', '100%'] }} 
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-full w-1/3 bg-gold/50" 
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-12 rounded-xl bg-white/5 border border-white/5" />
                    <div className="h-12 rounded-xl bg-white/5 border border-white/5" />
                    <div className="h-12 rounded-xl bg-gold/20 border border-gold/20" />
                  </div>
                </div>

                {/* Simulated Bot Interaction */}
                <div className="flex gap-4 items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                  <Bot size={24} className="text-gold" />
                  <div className="flex-1 h-2 bg-white/10 rounded-full" />
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gold animate-ping" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 glass-card p-6 border-gold/20"
            >
              <Shield className="text-gold mb-3" size={32} />
              <p className="text-xs font-bold uppercase tracking-widest">Quantum Security</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechInnovation;
