import React from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, AlertCircle, FileText, Download, Share2 } from 'lucide-react';

const cases = [
  {
    id: 'LX-4920',
    status: 'In Progress',
    progress: 65,
    title: 'Intellectual Property Dispute',
    lastUpdate: '2 hours ago',
    steps: [
      { label: 'Case Filing', status: 'completed' },
      { label: 'Documentation', status: 'completed' },
      { label: 'Evidence Review', status: 'current' },
      { label: 'Court Hearing', status: 'pending' },
      { label: 'Final Verdict', status: 'pending' },
    ]
  }
];

const CaseTracking = () => {
  return (
    <section className="py-24 bg-navy-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs">Real-time Oversight</span>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Track Your Justice <br />
                in <span className="text-gradient-gold">Real-Time.</span>
              </h2>
              <p className="text-white/60 text-lg">
                Our advanced dashboard provides 24/7 transparency into your legal proceedings. Monitor milestones, access documents, and communicate with your legal team instantly.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Check, title: 'Milestone Tracking', desc: 'Detailed view of every step in your case.' },
                { icon: FileText, title: 'Secure Vault', desc: 'Encrypted storage for all your sensitive legal documents.' },
                { icon: Clock, title: 'Instant Updates', desc: 'Push notifications for every court filing or status change.' }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-white/40 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <button className="btn-gold">Access My Dashboard</button>
          </div>

          {/* Dashboard Preview */}
          <div className="relative">
            <div className="absolute inset-0 bg-gold/10 rounded-[40px] blur-[80px]" />
            
            <motion.div
              initial={{ opacity: 0, rotateY: -15, rotateX: 10 }}
              whileInView={{ opacity: 1, rotateY: -5, rotateX: 5 }}
              className="glass-card p-8 relative z-10 border-white/20 shadow-2xl"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-10">
                <div>
                  <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Active Case</p>
                  <h3 className="text-2xl font-bold">{cases[0].title}</h3>
                  <p className="text-gold font-mono text-xs">{cases[0].id}</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold text-xs font-bold flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                  {cases[0].status}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-10">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/60">Overall Progress</span>
                  <span className="text-gold font-bold">{cases[0].progress}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cases[0].progress}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-gold to-gold-light shadow-gold-glow"
                  />
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-6 relative mb-10">
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/10" />
                {cases[0].steps.map((step, i) => (
                  <div key={i} className="flex gap-6 items-center relative z-10">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                      step.status === 'completed' ? 'bg-gold border-gold' : 
                      step.status === 'current' ? 'bg-primary border-gold' : 'bg-primary border-white/20'
                    }`}>
                      {step.status === 'completed' && <Check size={12} className="text-primary" />}
                      {step.status === 'current' && <div className="w-2 h-2 rounded-full bg-gold animate-ping" />}
                    </div>
                    <span className={`text-sm font-medium ${
                      step.status === 'pending' ? 'text-white/20' : 
                      step.status === 'current' ? 'text-gold font-bold' : 'text-white/80'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Files */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-all">
                  <div className="flex gap-3 items-center">
                    <FileText size={20} className="text-white/40 group-hover:text-gold" />
                    <span className="text-xs">evidence_v1.pdf</span>
                  </div>
                  <Download size={16} className="text-white/20 group-hover:text-gold" />
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center group cursor-pointer hover:bg-white/10 transition-all">
                  <div className="flex gap-3 items-center">
                    <FileText size={20} className="text-white/40 group-hover:text-gold" />
                    <span className="text-xs">court_order.docx</span>
                  </div>
                  <Share2 size={16} className="text-white/20 group-hover:text-gold" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseTracking;
