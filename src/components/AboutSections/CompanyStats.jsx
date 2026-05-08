import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Global Clients', value: '10K+', suffix: '' },
  { label: 'Cases Resolved', value: '500', suffix: '+' },
  { label: 'Success Rate', value: '98', suffix: '%' },
  { label: 'Legal Experts', value: '50', suffix: '+' }
];

const CompanyStats = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden border-y border-white/5">
      {/* Background Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -100, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: '2px',
              height: '2px',
              backgroundColor: '#D4AF37',
              borderRadius: '50%'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="text-5xl md:text-7xl font-bold text-gradient-gold">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompanyStats;
