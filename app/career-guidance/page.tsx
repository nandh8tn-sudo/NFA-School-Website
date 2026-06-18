'use client';

import { motion } from 'framer-motion';

const PageTemplate = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
    <div className="pt-32 pb-16 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-bold text-light mb-6"
      >
        {title} <span className="gradient-text">Coming Soon</span>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-light/70"
      >
        {subtitle}
      </motion.p>
    </div>

    <section className="section-padding">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-dark p-16 rounded-2xl text-center max-w-2xl mx-auto"
      >
        <p className="text-4xl mb-4">🚀</p>
        <p className="text-light/70 text-lg">This page is under development. Check back soon for exciting content!</p>
      </motion.div>
    </section>
  </div>
);

export default function CareerGuidancePage() {
  return <PageTemplate title="Career Guidance" subtitle="Explore your career path with NFA" />;
}
