import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Briefcase, Landmark, Home, Globe, ArrowRight, Gavel } from 'lucide-react';

const services = [
  {
    title: 'Criminal Law',
    description: 'Expert defense for complex criminal cases, protecting your rights and freedom.',
    icon: Gavel,
    color: 'from-red-500/20 to-primary'
  },
  {
    title: 'Family Law',
    description: 'Compassionate guidance for divorce, custody, and family matters.',
    icon: Users,
    color: 'from-blue-500/20 to-primary'
  },
  {
    title: 'Cyber Crime',
    description: 'Advanced legal solutions for digital era threats and data privacy.',
    icon: Shield,
    color: 'from-emerald-500/20 to-primary'
  },
  {
    title: 'Corporate Law',
    description: 'Strategic legal counsel for businesses, mergers, and acquisitions.',
    icon: Briefcase,
    color: 'from-gold/20 to-primary'
  },
  {
    title: 'Property Law',
    description: 'Seamless legal handling of real estate transactions and disputes.',
    icon: Home,
    color: 'from-purple-500/20 to-primary'
  },
  {
    title: 'Immigration Law',
    description: 'Professional assistance for visas, residency, and global mobility.',
    icon: Globe,
    color: 'from-orange-500/20 to-primary'
  }
];

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative glass-card p-8 h-full overflow-hidden transition-all duration-500 hover:border-gold/50"
    >
      {/* Background Glow */}
      <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${service.color} blur-3xl group-hover:scale-150 transition-transform duration-700`} />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-500">
          <service.icon className="text-gold group-hover:text-primary transition-colors duration-500" size={28} />
        </div>
        
        <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{service.title}</h3>
        <p className="text-white/60 leading-relaxed mb-8">
          {service.description}
        </p>
        
        <button className="flex items-center gap-2 text-gold font-semibold group/btn">
          Explore Service
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
        </button>
      </div>

      {/* Subtle border reveal */}
      <div className="absolute inset-0 border border-gold/0 rounded-2xl group-hover:border-gold/30 transition-all duration-500" />
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 relative bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-xs"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold"
          >
            Elite Legal Solutions <br />
            for <span className="text-gradient-gold">Every Challenge.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50"
          >
            We provide comprehensive legal services backed by decades of experience and cutting-edge digital integration.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
