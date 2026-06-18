'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar } from 'lucide-react';

export default function AdmissionsPage() {
  const timeline = [
    { month: 'October', event: 'Applications Open' },
    { month: 'November', event: 'Entrance Exam' },
    { month: 'December', event: 'Personal Interviews' },
    { month: 'January', event: 'Admission Offers' },
  ];

  const programs = [
    { name: 'Senior School', grades: 'XI - XII', seats: 150, color: 'from-blue-500 to-cyan-500' },
    { name: 'Middle School', grades: 'VI - X', seats: 200, color: 'from-green-500 to-emerald-500' },
    { name: 'Primary School', grades: 'I - V', seats: 180, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <div className="pt-32 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-light mb-6"
        >
          Admissions <span className="gradient-text">Portal</span>
        </motion.h1>
      </div>

      <section className="section-padding">
        {/* Programs */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-light mb-8 text-center">Programs Available</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {programs.map((prog, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`glass-dark p-6 rounded-2xl bg-gradient-to-br ${prog.color} bg-opacity-10`}
              >
                <h3 className="text-xl font-bold text-light mb-2">{prog.name}</h3>
                <p className="text-gold text-sm mb-4">Grades: {prog.grades}</p>
                <p className="text-light/70">Seats: {prog.seats}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-light mb-8 text-center">Admission Timeline</h2>
          <div className="max-w-2xl mx-auto space-y-6">
            {timeline.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-6 rounded-2xl flex items-center gap-6"
              >
                <div className="flex-shrink-0">
                  <Calendar className="w-8 h-8 text-gold" />
                </div>
                <div>
                  <p className="text-gold font-bold">{item.month}</p>
                  <p className="text-light">{item.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="mailto:admissions@nfa.edu?subject=Admission%20Application"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold rounded-lg neon-glow hover:scale-105 active:scale-95 transition-all"
          >
            Apply Online
          </Link>
        </div>
      </section>
    </div>
  );
}
