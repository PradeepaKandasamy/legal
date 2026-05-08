import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-navy-800/30 -skew-x-12 translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <div className="space-y-4 mb-12">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Reach Out</span>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight">
                Secure Your <br />
                <span className="text-gradient-gold italic">Legal Future.</span>
              </h2>
              <p className="text-white/60 text-lg">
                Our team is ready to provide the elite legal counsel you deserve. Contact us today for a confidential consultation.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: MapPin, title: 'Global Headquarters', value: '101 Wall Street, New York, NY 10005' },
                { icon: Phone, title: 'Emergency Legal Line', value: '+1 (555) 000-8888' },
                { icon: Mail, title: 'General Inquiries', value: 'contact@lexpro.legal' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-gold transition-colors">
                    <item.icon className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-white/40 uppercase tracking-widest text-xs mb-1">{item.title}</h4>
                    <p className="text-xl font-medium group-hover:text-gold transition-colors">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card p-10 shadow-2xl relative"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gold/10 rounded-full blur-3xl" />
            
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-white/40">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-white/40">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Legal Service</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors appearance-none">
                  <option className="bg-navy-900">Corporate Law</option>
                  <option className="bg-navy-900">Criminal Defense</option>
                  <option className="bg-navy-900">Family Matters</option>
                  <option className="bg-navy-900">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-white/40">Message</label>
                <textarea
                  rows="4"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Describe your case briefly..."
                />
              </div>

              <button className="btn-gold w-full flex items-center justify-center gap-2 group">
                Send Consultation Request
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
