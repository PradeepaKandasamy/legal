import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Video, Mic, Bell, Send, User } from 'lucide-react';

const ClientCommunication = () => {
  return (
    <section className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Chat Interface Preview */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card p-2 border-white/10 rounded-[40px] shadow-2xl overflow-hidden aspect-video bg-navy-900/50"
          >
            <div className="h-full flex flex-col p-6">
              <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                    <User size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold">Marcus Thorne</h4>
                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Counsel Online</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-primary transition-all">
                    <Video size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-primary transition-all">
                    <Mic size={18} />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex-shrink-0" />
                  <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/5 text-sm text-white/60 max-w-[80%]">
                    Good morning. I've uploaded the new evidence pack. Please review it before our 11:30 AM session.
                  </div>
                </div>
                <div className="flex gap-4 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-gold flex-shrink-0 flex items-center justify-center text-primary font-bold text-[10px]">YOU</div>
                  <div className="p-4 rounded-2xl rounded-tr-none bg-gold/10 border border-gold/20 text-sm text-white/90 max-w-[80%]">
                    Understood. I'll check it immediately. Is the courtroom confirmed?
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <div className="flex-1 bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center text-white/20 text-sm">
                  Type your message securely...
                </div>
                <button className="w-14 h-14 rounded-2xl bg-gold flex items-center justify-center text-primary shadow-gold-glow">
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Direct Access</span>
              <h2 className="text-4xl md:text-5xl font-bold">Elite Legal <br /> <span className="text-gradient-gold italic">Concierge.</span></h2>
              <p className="text-white/60 text-lg leading-relaxed">
                Connect directly with your legal team via our encrypted communication hub. Experience seamless video, voice, and instant messaging.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: MessageSquare, title: 'Live Chat', desc: 'Instant partner access.' },
                { icon: Video, title: 'Video Sync', desc: 'Face-to-face updates.' },
                { icon: Bell, title: 'Smart Alerts', desc: 'Phase change pings.' },
                { icon: Mic, title: 'Voice Memos', desc: 'Secure audio logs.' }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-gold/30 transition-all">
                  <item.icon className="text-gold mb-4" size={24} />
                  <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientCommunication;
