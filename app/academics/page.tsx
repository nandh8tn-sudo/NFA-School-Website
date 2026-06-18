'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AcademicsPage() {
  const items = [
    { title: 'Curriculum', href: '/academics/curriculum', text: 'Structured learning across STEM, humanities, languages, and life skills.' },
    { title: 'Programs', href: '/academics/programs', text: 'Primary, middle, and senior school programs with future-ready pathways.' },
    { title: 'Online Learning', href: '/academics/online', text: 'Digital dashboards, assignments, resources, and AI learning support.' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <h1 className="text-5xl md:text-6xl font-bold text-light text-center mb-12">
          Academic <span className="gradient-text">Excellence</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="glass-dark p-8 rounded-2xl">
              <h2 className="text-2xl font-bold text-light mb-3">{item.title}</h2>
              <p className="text-light/65 mb-6">{item.text}</p>
              <Link href={item.href} className="text-gold font-semibold hover:text-yellow-300">Explore</Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
