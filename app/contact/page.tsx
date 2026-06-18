'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <section className="section-padding pt-32">
        <h1 className="text-5xl md:text-6xl font-bold text-light text-center mb-12">
          Contact <span className="gradient-text">NFA</span>
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {[
            { icon: Phone, label: 'Phone', value: '+91 (800) 123-4567' },
            { icon: Mail, label: 'Email', value: 'info@nfa.edu' },
            { icon: MapPin, label: 'Location', value: 'New Delhi, India' },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }} className="glass-dark p-8 rounded-2xl text-center">
                <Icon className="mx-auto mb-4 text-gold" size={32} />
                <p className="text-light/60 text-sm">{item.label}</p>
                <p className="text-light font-bold">{item.value}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="glass-dark p-8 rounded-2xl max-w-3xl mx-auto">
          <p className="text-light/75 text-center">For admissions, visits, prospectus requests, and general enquiries, email us or call the campus office.</p>
        </div>
      </section>
    </div>
  );
}
