import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scale, Gavel, Lightbulb, Lock } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Integrity', desc: 'Upholding the highest ethical standards in every legal interaction.' },
  { icon: Scale, title: 'Justice', desc: 'Unwavering commitment to fair and equitable legal outcomes.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Constantly evolving our methods to serve you better and faster.' },
  { icon: Lock, title: 'Confidentiality', desc: 'Your privacy is our priority, protected by quantum-grade security.' },
  { icon: Gavel, title: 'Transparency', desc: 'Clear, honest communication throughout your entire legal journey.' }
];

const CoreValues = () => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Our Ethos</span>
          <h2 className="text-4xl md:text-5xl font-bold">The Pillars of <span className="text-gradient-gold">LEXPRO.</span></h2>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card p-8 text-center hover:border-gold/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-8 group-hover:bg-gold transition-colors duration-500">
                <value.icon size={32} className="text-gold group-hover:text-primary transition-all duration-500 group-hover:rotate-[360deg]" />
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-gold transition-colors">{value.title}</h3>
              <p className="text-white/40 text-xs leading-relaxed">
                {value.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
