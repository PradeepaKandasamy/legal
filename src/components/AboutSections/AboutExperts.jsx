import React from 'react';
import { motion } from 'framer-motion';
import { Users, Globe, ExternalLink, Star } from 'lucide-react';

const experts = [
  {
    name: 'Sarah Montgomery',
    role: 'Senior Corporate Partner',
    experience: '15+ Years',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'M&A Specialist'
  },
  {
    name: 'Marcus Thorne',
    role: 'Managing Director',
    experience: '20+ Years',
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Lead Strategist'
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of Digital Justice',
    experience: '12+ Years',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Tech-Law Integration'
  },
  {
    name: 'Julian Vance',
    role: 'Cyber-Crime Partner',
    experience: '10+ Years',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
    specialization: 'Data Privacy'
  }
];

const AboutExperts = () => {
  return (
    <section className="py-32 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">The Minds Behind LEXPRO</span>
          <h2 className="text-4xl md:text-5xl font-bold">Meet Our <span className="text-gradient-gold">Visionaries.</span></h2>
          <p className="text-white/40 max-w-2xl mx-auto">
            A diverse collective of elite legal partners and technology innovators dedicated to your success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {experts.map((expert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center"
            >
              <div className="relative mb-8 inline-block">
                {/* Circular Profile Container */}
                <div className="w-48 h-48 rounded-full p-1.5 bg-gradient-to-tr from-gold to-transparent relative z-10 transition-transform duration-500 group-hover:scale-105">
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary">
                    <img
                      src={expert.image}
                      alt={expert.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                </div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gold rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                
                {/* Rating Badge */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary border border-gold px-3 py-1 rounded-full flex items-center gap-1 z-20 shadow-lg">
                  <Star size={12} className="text-gold fill-gold" />
                  <span className="text-xs font-bold">{expert.rating}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-bold group-hover:text-gold transition-colors">{expert.name}</h3>
                <p className="text-gold/80 font-medium text-sm">{expert.role}</p>
                <p className="text-white/40 text-[10px] uppercase tracking-[0.2em]">{expert.specialization}</p>
                
                <div className="flex justify-center gap-4 pt-4 opacity-40 group-hover:opacity-100 transition-opacity">
                  <Users size={18} className="cursor-pointer hover:text-gold" />
                  <Globe size={18} className="cursor-pointer hover:text-gold" />
                  <ExternalLink size={18} className="cursor-pointer hover:text-gold" />
                </div>
                
                <button className="mt-6 text-xs font-bold text-white/40 group-hover:text-gold uppercase tracking-widest border-b border-white/10 group-hover:border-gold transition-all pb-1">
                  Book Consultation
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutExperts;
