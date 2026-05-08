import React from 'react';
import { motion } from 'framer-motion';
import { Star, Users, Globe, ExternalLink, Award } from 'lucide-react';

const lawyers = [
  {
    name: 'Sarah Montgomery',
    role: 'Senior Corporate Partner',
    experience: '15+ Years',
    successRate: '99%',
    languages: ['English', 'French'],
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'M&A Specialist'
  },
  {
    name: 'Marcus Thorne',
    role: 'Managing Director',
    experience: '20+ Years',
    successRate: '100%',
    languages: ['English', 'German'],
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Lead Strategist'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of Digital Justice',
    experience: '12+ Years',
    successRate: '98%',
    languages: ['English', 'Spanish'],
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Tech-Law Integration'
  },
  {
    name: 'Julian Vance',
    role: 'Cyber-Crime Partner',
    experience: '10+ Years',
    successRate: '97%',
    languages: ['English', 'Japanese'],
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Data Privacy'
  }
];

const LawyerCard = ({ lawyer, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group glass-card p-8 hover:border-gold/30 transition-all duration-500 overflow-hidden relative"
    >
      {/* Background Shine Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gold/0 via-gold/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Profile Image with Glow */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gold rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          <div className="w-40 h-40 rounded-full p-1 bg-gradient-to-tr from-gold to-transparent relative z-10">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary">
              <img
                src={lawyer.image}
                alt={lawyer.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
          {/* Rating Badge */}
          <div className="absolute -bottom-2 right-2 bg-primary border border-gold px-3 py-1 rounded-full flex items-center gap-1 z-20 shadow-lg scale-90">
            <Star size={12} className="text-gold fill-gold" />
            <span className="text-xs font-bold">{lawyer.rating}</span>
          </div>
        </div>

        <div className="space-y-4 w-full">
          <div>
            <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{lawyer.name}</h3>
            <p className="text-gold/80 font-medium text-sm">{lawyer.role}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
            <div className="text-left">
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Experience</p>
              <p className="text-sm font-bold">{lawyer.experience}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Success Rate</p>
              <p className="text-sm font-bold text-emerald-500">{lawyer.successRate}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {lawyer.languages.map((lang, i) => (
              <span key={i} className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-white/60">
                {lang}
              </span>
            ))}
          </div>

          <div className="flex justify-center gap-4 pt-6">
            <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
              <Users size={18} />
            </button>
            <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
              <Globe size={18} />
            </button>
            <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-gold hover:text-primary transition-all">
              <ExternalLink size={18} />
            </button>
          </div>

          <button className="btn-gold w-full !py-3 !text-xs mt-6 flex items-center justify-center gap-2 group-hover:shadow-gold-glow transition-all">
            <Award size={16} />
            Book Appointment
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedLawyers = () => {
  return (
    <section className="py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Elite Counsel</span>
          <h2 className="text-4xl md:text-5xl font-bold">Featured <span className="text-gradient-gold">Partners.</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto">
            A collective of legal masters, each specializing in high-stakes litigation and strategic advisory.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {lawyers.map((lawyer, index) => (
            <LawyerCard key={index} lawyer={lawyer} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLawyers;
