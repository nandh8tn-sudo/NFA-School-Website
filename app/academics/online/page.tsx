'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export default function OnlineLearningPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6">
            Online <span className="gradient-text">Learning</span>
          </h1>
          <p className="text-xl text-light/70 mb-8">
            Student, parent, and teacher dashboards keep learning connected beyond the classroom.
          </p>
          <div className="space-y-4">
            {['Assignments and submissions', 'Progress dashboards', 'Study resources', 'AI-assisted support'].map((item) => (
              <div key={item} className="glass-dark p-5 rounded-2xl flex items-center gap-3">
                <CheckCircle className="text-gold" />
                <span className="text-light">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
