'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function StudentLifePage() {
  const categories = [
    {
      title: 'Clubs & Societies',
      count: '50+',
      clubs: ['Robotics', 'Debate', 'Art Circle', 'Tech Club', 'Drama Society', 'Sports'],
      icon: '🎭',
    },
    {
      title: 'Sports Teams',
      count: '20+',
      clubs: ['Cricket', 'Basketball', 'Badminton', 'Tennis', 'Swimming', 'Athletics'],
      icon: '🏆',
    },
    {
      title: 'House System',
      count: '4',
      clubs: ['Phoenix House', 'Eagle House', 'Dragon House', 'Lion House'],
      icon: '🏠',
    },
    {
      title: 'Events & Festivals',
      count: '25+',
      clubs: ['Annual Day', 'Sports Day', 'Cultural Fest', 'Science Fair', 'Tech Fest'],
      icon: '🎉',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy to-navy/50">
      {/* Header */}
      <div className="pt-32 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold text-light mb-6"
        >
          Student <span className="gradient-text">Life</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-light/70"
        >
          Join a vibrant community of achievers and innovators
        </motion.p>
      </div>

      {/* Categories */}
      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-dark p-8 rounded-2xl group hover:border-gold/40 transition-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-4xl mb-2">{category.icon}</p>
                  <h3 className="text-2xl font-bold text-light group-hover:text-gold transition-colors">
                    {category.title}
                  </h3>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold gradient-text">{category.count}</p>
                  <p className="text-light/60 text-xs">Total</p>
                </div>
              </div>

              <div className="space-y-2">
                {category.clubs.map((club, cidx) => (
                  <motion.div
                    key={cidx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: cidx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gold/5 transition-colors"
                  >
                    <div className="w-2 h-2 bg-gold rounded-full" />
                    <span className="text-light/80">{club}</span>
                  </motion.div>
                ))}
              </div>

              <Link
                href="/contact"
                className="mt-6 inline-flex text-gold text-sm font-semibold hover:text-gold/80 transition-colors hover:translate-x-1"
              >
                Explore →
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
