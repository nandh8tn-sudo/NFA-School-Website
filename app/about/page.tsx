'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-light mb-6">
            About <span className="gradient-text">NFA</span>
          </h1>
          <p className="text-xl text-light/70 mb-10">
            National Future School blends academic excellence, AI-enabled guidance, sports, arts, and values-based learning.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              ['1999', 'Founded'],
              ['5000+', 'Alumni'],
              ['98%', 'Placement'],
            ].map(([value, label]) => (
              <div key={label} className="glass-dark p-6 rounded-2xl">
                <p className="text-3xl font-bold gradient-text">{value}</p>
                <p className="text-light/70">{label}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="inline-flex px-8 py-3 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold rounded-lg neon-glow">
            Contact Us
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
