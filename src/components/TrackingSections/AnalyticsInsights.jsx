import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, PieChart, Activity, Info } from 'lucide-react';

const AnalyticsInsights = () => {
  return (
    <section className="py-24 bg-primary relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24 space-y-4">
          <span className="text-gold font-bold uppercase tracking-[0.4em] text-xs">Data Visualization</span>
          <h2 className="text-4xl md:text-5xl font-bold">Strategic <span className="text-gradient-gold italic">Insights.</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Leverage our data analytics to predict case outcomes and optimize legal strategy in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Completion Progress Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="glass-card p-10 border-white/10 flex flex-col justify-between h-[400px]"
          >
            <div className="flex justify-between items-start">
              <h4 className="text-xl font-bold">Resolution Velocity</h4>
              <Activity className="text-gold" size={20} />
            </div>
            
            <div className="flex-1 flex items-end justify-between gap-4 py-10 px-4">
              {[60, 45, 80, 55, 90, 70, 85].map((h, i) => (
                <div key={i} className="flex-1 group relative">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="w-full bg-white/5 border border-white/10 group-hover:bg-gold/40 group-hover:border-gold transition-all rounded-t-lg"
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gold text-primary text-[10px] font-bold px-2 py-1 rounded">
                    {h}%
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-6 border-t border-white/5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Efficiency Index</span>
              <span className="text-gold font-bold">+12.4%</span>
            </div>
          </motion.div>

          {/* Probability Matrix */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-10 border-white/10 h-[400px] flex flex-col"
          >
            <div className="flex justify-between items-start mb-10">
              <h4 className="text-xl font-bold">Outcome Matrix</h4>
              <TrendingUp className="text-blue-400" size={20} />
            </div>

            <div className="flex-1 flex items-center justify-center relative">
              <div className="w-48 h-48 rounded-full border-8 border-white/5 flex items-center justify-center">
                <div className="w-36 h-36 rounded-full border-8 border-gold border-t-transparent animate-spin-slow flex items-center justify-center text-3xl font-bold">
                  92%
                </div>
              </div>
              {/* Decorative data points */}
              <div className="absolute top-10 right-10 w-2 h-2 rounded-full bg-blue-500 animate-ping" />
              <div className="absolute bottom-10 left-10 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>

            <div className="space-y-4 pt-10">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/40 uppercase font-bold tracking-widest">Confidence Score</span>
                <span className="text-emerald-400 font-bold">EXCELLENT</span>
              </div>
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-emerald-500 shadow-emerald- glow" />
              </div>
            </div>
          </motion.div>

          {/* Legal Intelligence Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-10 border-gold/20 h-[400px] flex flex-col justify-between bg-gold/5"
          >
            <div className="flex justify-between items-start">
              <h4 className="text-xl font-bold text-gold">AI Prediction</h4>
              <PieChart className="text-gold" size={20} />
            </div>

            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <p className="text-sm italic leading-relaxed text-white/80">
                  "Based on recent filings in similar jurisdictions, our predictive model suggests a favorable outcome during the preliminary hearing."
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                  <Info size={20} />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold/60">Updated 5m ago</p>
              </div>
            </div>

            <button className="btn-gold w-full !py-3 !text-xs">
              View Detailed Strategy
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsInsights;
