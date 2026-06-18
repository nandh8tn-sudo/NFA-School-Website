'use client';

import { motion } from 'framer-motion';

export default function CurriculumPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6">
            Future-Ready <span className="gradient-text">Curriculum</span>
          </h1>
          <p className="text-xl text-light/70 mb-8">
            A balanced curriculum covering core academics, AI literacy, communication, leadership, sports, and creative expression.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['STEM Labs', 'Languages', 'AI Literacy', 'Arts & Design', 'Sports Science', 'Life Skills'].map((item) => (
              <div key={item} className="glass-dark p-6 rounded-2xl text-light font-semibold">{item}</div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
