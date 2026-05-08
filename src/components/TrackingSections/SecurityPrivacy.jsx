import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, ShieldCheck, Lock, Fingerprint } from 'lucide-react';

const SecurityPrivacy = () => {
  return (
    <section className="py-24 bg-navy-900 border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {[
            { icon: ShieldCheck, title: 'Quantum Vault', desc: 'Immutable storage for all legal files.' },
            { icon: Lock, title: 'E2E Encryption', desc: 'Your communication is strictly private.' },
            { icon: Fingerprint, title: 'Biometric Access', desc: 'Secure multi-factor authentication.' },
            { icon: ShieldAlert, title: 'Audit Transparency', desc: 'Real-time logs of all dashboard activity.' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="space-y-6 group"
            >
              <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 mx-auto flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all duration-500">
                <item.icon size={32} className="group-hover:rotate-[360deg] transition-transform duration-1000" />
              </div>
              <h4 className="text-xl font-bold">{item.title}</h4>
              <p className="text-white/40 text-xs leading-relaxed max-w-[200px] mx-auto">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityPrivacy;
