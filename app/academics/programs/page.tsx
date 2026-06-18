'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProgramsPage() {
  const programs = ['Primary School', 'Middle School', 'Senior School', 'Career Preparation'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <h1 className="text-5xl md:text-6xl font-bold text-light text-center mb-12">
          Academic <span className="gradient-text">Programs</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {programs.map((program, idx) => (
            <motion.div key={program} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="glass-dark p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-light mb-3">{program}</h2>
              <p className="text-light/65 mb-6">Personalized learning, strong mentoring, and practical exposure for every stage.</p>
              <Link href="/admissions" className="text-gold font-semibold hover:text-yellow-300">Apply Now</Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
