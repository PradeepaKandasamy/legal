import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Globe } from 'lucide-react';

const locations = [
  {
    city: 'New York City',
    address: 'World Trade Center, Suite 8800',
    phone: '+1 (212) 555-0198',
    email: 'nyc@lexpro.legal',
    hours: '08:00 AM - 08:00 PM',
    coords: { x: '30%', y: '40%' }
  },
  {
    city: 'London',
    address: 'The Shard, Level 24, Bridge St.',
    phone: '+44 20 7946 0101',
    email: 'london@lexpro.legal',
    hours: '09:00 AM - 07:00 PM',
    coords: { x: '50%', y: '30%' }
  },
  {
    city: 'Singapore',
    address: 'Marina Bay Sands Towers, #45-02',
    phone: '+65 6733 0000',
    email: 'asia@lexpro.legal',
    hours: '24/7 Operations',
    coords: { x: '80%', y: '60%' }
  }
];

const OfficeLocations = () => {
  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Global Presence</span>
          <h2 className="text-4xl md:text-5xl font-bold">Strategic <span className="text-gradient-gold italic">Locations.</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Our elite legal counsel is available in the world's most critical financial and judicial hubs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 border-white/5 hover:border-gold/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                  <MapPin size={32} />
                </div>
                <Globe size={24} className="text-white/10 group-hover:text-gold/50 transition-colors" />
              </div>

              <h4 className="text-2xl font-bold mb-4">{loc.city}</h4>
              <p className="text-white/60 text-sm mb-10 leading-relaxed">{loc.address}</p>

              <div className="space-y-4 border-t border-white/5 pt-8">
                <div className="flex items-center gap-4 text-sm text-white/40 group-hover:text-white transition-colors">
                  <Phone size={16} className="text-gold" />
                  <span>{loc.phone}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-white/40 group-hover:text-white transition-colors">
                  <Mail size={16} className="text-gold" />
                  <span>{loc.email}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-white/40 group-hover:text-white transition-colors">
                  <Clock size={16} className="text-gold" />
                  <span>{loc.hours}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cinematic Map Visualization Placeholder */}
        <div className="mt-32 relative h-[400px] w-full glass-card border-white/5 overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center grayscale opacity-10 group-hover:opacity-20 transition-opacity" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary via-transparent to-primary" />
          
          {/* Glowing location markers */}
          {locations.map((loc, i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
              className="absolute w-4 h-4 bg-gold rounded-full blur-sm"
              style={{ left: loc.coords.x, top: loc.coords.y }}
            />
          ))}
          
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <h5 className="text-[10px] font-bold uppercase tracking-[1em] text-white/20">Digital Global Grid</h5>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLocations;
