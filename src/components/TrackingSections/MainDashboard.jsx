import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, Bell, Shield, CheckCircle, FileText, ChevronRight } from 'lucide-react';

const stats = [
  { label: 'Active Cases', value: '03', icon: FileText, color: 'text-blue-400' },
  { label: 'Upcoming Hearings', value: '01', icon: Calendar, color: 'text-gold' },
  { label: 'Success Rate', value: '98%', icon: Shield, color: 'text-emerald-400' },
  { label: 'Pending Docs', value: '02', icon: Clock, color: 'text-red-400' }
];

const notifications = [
  { title: 'Evidence Accepted', time: '2 hours ago', type: 'success' },
  { title: 'Hearing Scheduled', time: 'Yesterday', type: 'info' },
  { title: 'Document Required', time: '2 days ago', type: 'warning' }
];

const MainDashboard = () => {
  return (
    <section className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 border-white/5 hover:border-white/10 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                </div>
              </div>
              <p className="text-4xl font-bold mb-2">{stat.value}</p>
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Active Case Card */}
          <div className="lg:col-span-2 glass-card p-10 border-white/10">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold">Current Case Status</h3>
              <button className="text-xs font-bold text-gold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                Full History <ChevronRight size={14} />
              </button>
            </div>

            <div className="space-y-12">
              <div className="flex items-center gap-8">
                <div className="w-20 h-20 rounded-full border-4 border-gold border-t-transparent animate-spin-slow flex items-center justify-center p-2">
                  <div className="w-full h-full rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold">
                    85%
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-gradient-gold uppercase tracking-tighter">Case #LX-8892: Corporate Merger Audit</h4>
                  <p className="text-white/40 text-sm">Status: Final compliance review before courtroom submission.</p>
                </div>
              </div>

              {/* Progress Line */}
              <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="absolute h-full bg-gradient-to-r from-blue-500 via-gold to-emerald-500 shadow-gold-glow"
                />
              </div>

              <div className="grid grid-cols-4 gap-4 text-center">
                {['Initiation', 'Discovery', 'Litigation', 'Resolution'].map((label, i) => (
                  <div key={i} className="space-y-2">
                    <div className={`w-3 h-3 rounded-full mx-auto ${i < 3 ? 'bg-gold shadow-gold-glow' : 'bg-white/10'}`} />
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${i < 3 ? 'text-white' : 'text-white/20'}`}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications Card */}
          <div className="glass-card p-10 border-white/10 flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-2xl font-bold flex items-center gap-4">
                Updates
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              </h3>
              <Bell size={20} className="text-white/40" />
            </div>

            <div className="space-y-6 flex-1">
              {notifications.map((note, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/20 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="font-bold text-sm group-hover:text-gold transition-colors">{note.title}</h5>
                    <span className="text-[9px] text-white/20 font-bold uppercase tracking-widest">{note.time}</span>
                  </div>
                  <p className="text-[11px] text-white/40 leading-relaxed">Update regarding your ongoing case phase transition.</p>
                </div>
              ))}
            </div>

            <button className="btn-gold w-full mt-8 !py-3 !text-xs">
              Open Notification Center
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MainDashboard;
