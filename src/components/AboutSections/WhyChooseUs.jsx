import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Lock, BarChart3, FileCheck, Headphones } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Trusted Legal Experts',
    desc: 'Our partners are top-tier legal professionals with decades of proven courtroom success.'
  },
  {
    icon: Zap,
    title: 'AI-Powered Assistance',
    desc: 'Leverage our proprietary AI for rapid document analysis and preliminary legal research.'
  },
  {
    icon: Lock,
    title: 'Secure Data Protection',
    desc: 'Bank-grade encryption for all your sensitive legal documents and communications.'
  },
  {
    icon: BarChart3,
    title: 'Real-Time Tracking',
    desc: 'Monitor every milestone of your case with live updates via our digital dashboard.'
  },
  {
    icon: FileCheck,
    title: 'Fast Documentation',
    desc: 'Automated legal filing systems that reduce processing time by up to 60%.'
  },
  {
    icon: Headphones,
    title: '24/7 Premium Support',
    desc: 'Round-the-clock access to legal advice and case management support.'
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-32 bg-navy-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div className="space-y-4">
            <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">The Advantage</span>
            <h2 className="text-4xl md:text-5xl font-bold max-w-xl">
              Why Elite Clients <br />
              Trust <span className="text-gradient-gold">LEXPRO.</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm">
            We combine traditional legal excellence with the efficiency of modern technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group glass-card p-10 relative overflow-hidden border-white/5 hover:border-gold/30 transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
                <feature.icon className="text-gold group-hover:text-primary transition-colors" size={28} />
              </div>

              <h3 className="text-xl font-bold mb-4 group-hover:text-gold transition-colors">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {feature.desc}
              </p>

              {/* Decorative Glow */}
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-gold/5 rounded-full blur-3xl group-hover:bg-gold/10 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
