import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Search, FileText, Gavel, CheckCircle } from 'lucide-react';

const steps = [
  {
    title: 'Consultation',
    desc: 'Initial brief and elite legal discovery to understand your unique objectives.',
    icon: MessageSquare,
    time: 'Step 01'
  },
  {
    title: 'Case Evaluation',
    desc: 'Proprietary AI-assisted analysis of merits, risks, and strategic pathways.',
    icon: Search,
    time: 'Step 02'
  },
  {
    title: 'Documentation',
    desc: 'Rapid drafting and secure vaulting of all necessary legal frameworks.',
    icon: FileText,
    time: 'Step 03'
  },
  {
    title: 'Legal Action',
    desc: 'Elite representation in courtrooms or negotiation chambers.',
    icon: Gavel,
    time: 'Step 04'
  },
  {
    title: 'Resolution',
    desc: 'Final verdict or agreement with comprehensive post-case support.',
    icon: CheckCircle,
    time: 'Step 05'
  }
];

const ServiceTimeline = () => {
  return (
    <section className="py-32 bg-navy-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">The Blueprint</span>
          <h2 className="text-4xl md:text-5xl font-bold">Our Legal <span className="text-gradient-gold">Process.</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">
            A transparent, 5-step framework designed for speed, security, and success.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-white/5 overflow-hidden">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-gold via-gold/50 to-gold shadow-gold-glow"
            />
          </div>

          <div className="space-y-32">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex items-center gap-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="space-y-4">
                    <span className="text-gold font-mono text-sm tracking-tighter opacity-50">{step.time}</span>
                    <h3 className="text-3xl font-bold">{step.title}</h3>
                    <p className="text-white/40 max-w-sm ml-auto mr-0 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-primary border-2 border-gold flex items-center justify-center shadow-gold-glow group hover:bg-gold transition-colors duration-500">
                    <step.icon className="text-gold group-hover:text-primary transition-colors duration-500" size={32} />
                  </div>
                  {/* Glowing Pulse */}
                  <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-xl animate-pulse" />
                </div>

                <div className="flex-1 hidden md:block">
                  {/* Decorative background element */}
                  <div className="h-px w-32 bg-gradient-to-r from-gold/0 to-gold/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceTimeline;
