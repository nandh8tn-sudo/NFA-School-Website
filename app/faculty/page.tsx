'use client';

import { motion } from 'framer-motion';

export default function FacultyPage() {
  const departments = [
    { name: 'Science Department', heads: 15, color: 'from-blue-500 to-cyan-500' },
    { name: 'Humanities Department', heads: 12, color: 'from-purple-500 to-pink-500' },
    { name: 'Mathematics Department', heads: 10, color: 'from-green-500 to-emerald-500' },
    { name: 'Languages Department', heads: 8, color: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      <div className="pt-32 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-bold text-light mb-6"
        >
          Meet Our <span className="gradient-text">Faculty</span>
        </motion.h1>
      </div>

      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {departments.map((dept, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`glass-dark p-6 rounded-2xl bg-gradient-to-br ${dept.color} bg-opacity-10 text-center`}
            >
              <p className="text-3xl font-bold gradient-text mb-2">{dept.heads}</p>
              <p className="text-light font-semibold">{dept.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Faculty Grid Placeholder */}
        <div className="text-center glass-dark p-12 rounded-2xl">
          <p className="text-light/70">Faculty profiles and detailed information coming soon</p>
        </div>
      </section>
    </div>
  );
}
