import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Zap, PhoneCall, ArrowRight } from 'lucide-react';

const EmergencyHelp = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative glass-card p-12 lg:p-20 border-red-500/20 overflow-hidden bg-gradient-to-br from-red-500/5 via-transparent to-primary"
        >
          {/* Pulsing Background effects */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-red-500/5 rounded-full blur-[120px] animate-pulse" />

          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-red-500/10 border border-red-500/20 backdrop-blur-xl">
                <ShieldAlert className="text-red-500 w-4 h-4 animate-ping" />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-red-500">Emergency Protocol Active</span>
              </div>

              <h2 className="text-4xl md:text-7xl font-bold leading-tight">
                Crisis <br />
                <span className="text-red-500 italic">Intervention.</span>
              </h2>

              <p className="text-xl text-white/60 max-w-xl leading-relaxed">
                Facing an immediate legal threat or urgent regulatory action? Our rapid-response team is available 24/7 for critical legal defense.
              </p>

              <div className="flex flex-wrap gap-6 pt-6">
                <button className="px-10 py-5 rounded-2xl bg-red-600 text-white font-bold flex items-center gap-3 hover:bg-red-700 transition-all shadow-[0_0_40px_rgba(220,38,38,0.3)] group">
                  <Zap size={20} className="fill-white" />
                  Instant Connect
                </button>
                <button className="btn-outline !border-white/10 !text-white/60 hover:!border-white/30 flex items-center gap-3">
                  <PhoneCall size={20} />
                  Urgent Callback
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { title: '24/7 Rapid Response', desc: 'Elite counsel standby for immediate action.' },
                { title: 'Secured Comm-Link', desc: 'Untraceable, high-encryption support lines.' },
                { title: 'Cross-Border Defense', desc: 'Immediate global legal intervention.' }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all group flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-lg mb-1 group-hover:text-red-500 transition-colors">{item.title}</h4>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                  <ArrowRight size={20} className="text-white/10 group-hover:text-red-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EmergencyHelp;
