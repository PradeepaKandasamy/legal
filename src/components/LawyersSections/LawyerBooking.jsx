import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Video, User, Check, Landmark } from 'lucide-react';

const LawyerBooking = () => {
  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Secure Your Session</span>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Seamless <br />
                <span className="text-gradient-gold italic">Consultation.</span>
              </h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Book a high-priority consultation with our senior partners. Choose between in-person high-security sessions or encrypted video conferencing.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Video, label: 'Encrypted Video Consultation' },
                { icon: Calendar, label: 'Flexible Scheduling' },
                { icon: User, label: 'Senior Partner Matching' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-primary transition-all">
                    <item.icon size={24} />
                  </div>
                  <span className="text-lg font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card p-10 border-white/10 shadow-2xl relative"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl animate-pulse" />
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-gold/50 flex flex-col items-center gap-2">
                  <Video className="text-gold" />
                  <span className="text-xs font-bold uppercase tracking-widest">Video Call</span>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity cursor-pointer">
                  <Landmark className="text-white" />
                  <span className="text-xs font-bold uppercase tracking-widest">In-Person</span>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Select Partner</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors appearance-none">
                  <option className="bg-navy-900">Marcus Thorne (Managing Director)</option>
                  <option className="bg-navy-900">Sarah Montgomery (Senior Partner)</option>
                  <option className="bg-navy-900">Elena Rodriguez (Digital Lead)</option>
                </select>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] uppercase tracking-widest font-bold text-white/40">Available Slots (May 12, 2026)</label>
                <div className="grid grid-cols-3 gap-3">
                  {['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM', '06:00 PM'].map((time, i) => (
                    <button key={i} className={`py-3 px-2 rounded-xl text-[10px] font-bold border transition-all ${i === 0 ? 'bg-gold text-primary border-gold shadow-gold-glow' : 'bg-white/5 border-white/10 hover:border-gold/50'}`}>
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <button className="btn-gold w-full flex items-center justify-center gap-3 group">
                Confirm Priority Booking
                <Check size={18} className="group-hover:scale-125 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LawyerBooking;
