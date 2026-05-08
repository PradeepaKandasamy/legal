import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Briefcase, Landmark, Home, Globe, FileText, Bot, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Criminal Law',
    description: 'Elite defense for high-stakes criminal proceedings with a track record of acquittal.',
    icon: Shield,
    color: 'from-red-500/20 to-primary',
    tag: 'Elite Defense'
  },
  {
    title: 'Corporate Law',
    description: 'Strategic counsel for mergers, acquisitions, and global business compliance.',
    icon: Briefcase,
    color: 'from-gold/20 to-primary',
    tag: 'Strategic'
  },
  {
    title: 'Cyber Crime',
    description: 'Advanced legal protection against digital threats and data privacy violations.',
    icon: Bot,
    color: 'from-emerald-500/20 to-primary',
    tag: 'Future-Ready'
  },
  {
    title: 'Family Law',
    description: 'Compassionate and private resolution for sensitive family and estate matters.',
    icon: Users,
    color: 'from-blue-500/20 to-primary',
    tag: 'Private'
  },
  {
    title: 'Property Law',
    description: 'Seamless handling of high-value real estate transactions and litigation.',
    icon: Home,
    color: 'from-purple-500/20 to-primary',
    tag: 'High-Value'
  },
  {
    title: 'Immigration Law',
    description: 'Global mobility solutions for elite professionals and international corporations.',
    icon: Globe,
    color: 'from-orange-500/20 to-primary',
    tag: 'Global'
  },
  {
    title: 'Documentation',
    description: 'Encrypted, automated legal document generation and verification systems.',
    icon: FileText,
    color: 'from-cyan-500/20 to-primary',
    tag: 'Automated'
  },
  {
    title: 'AI Assistance',
    description: 'Real-time preliminary legal analysis powered by our proprietary AI engine.',
    icon: Landmark,
    color: 'from-gold/30 to-primary',
    tag: 'AI-First'
  }
];

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -15, rotateX: 5, rotateY: 5 }}
      className="group relative glass-card p-10 h-full overflow-hidden transition-all duration-500 hover:border-gold/50 cursor-pointer"
    >
      {/* Background Glow */}
      <div className={`absolute -right-16 -top-16 w-48 h-48 bg-gradient-to-br ${service.color} blur-[80px] group-hover:scale-150 transition-transform duration-700 opacity-50`} />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-500">
            <service.icon className="text-gold group-hover:text-primary transition-colors duration-500" size={32} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gold/60 border border-gold/20 px-3 py-1 rounded-full">
            {service.tag}
          </span>
        </div>
        
        <h3 className="text-3xl font-bold mb-6 group-hover:text-gold transition-colors">{service.title}</h3>
        <p className="text-white/50 leading-relaxed mb-10 text-lg">
          {service.description}
        </p>
        
        <div className="flex items-center gap-3 text-gold font-bold group/btn">
          <span className="border-b-2 border-gold/0 group-hover/btn:border-gold transition-all pb-1">
            Learn More
          </span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-3" />
        </div>
      </div>

      {/* Subtle border reveal */}
      <div className="absolute inset-0 border border-gold/0 rounded-3xl group-hover:border-gold/20 transition-all duration-700" />
    </motion.div>
  );
};

const ServicesGrid = () => {
  return (
    <section className="py-32 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Our Expertise</span>
          <h2 className="text-5xl md:text-6xl font-bold">
            Elite Legal <br />
            <span className="text-gradient-gold">Infrastructure.</span>
          </h2>
          <p className="text-white/40 text-lg">
            A comprehensive suite of legal services designed for the modern era, combining traditional rigor with digital agility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
