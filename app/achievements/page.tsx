'use client';

import { motion } from 'framer-motion';
import { Award, Users, BookOpen, Zap } from 'lucide-react';

export default function AchievementsPage() {
  const achievements = [
    {
      year: '2024',
      title: 'National Science Olympiad',
      description: 'Gold medal in Physics and Silver in Chemistry',
      icon: '🏅',
    },
    {
      year: '2023',
      title: 'International Debate Championship',
      description: 'First place in Global Youth Debate Forum',
      icon: '🎤',
    },
    {
      year: '2023',
      title: 'Sports Excellence',
      description: '15 National championships in various sports',
      icon: '🏆',
    },
    {
      year: '2022',
      title: 'Academic Excellence',
      description: '98% university placement rate',
      icon: '📚',
    },
    {
      year: '2022',
      title: 'Innovation Award',
      description: 'Tech innovations recognized internationally',
      icon: '💡',
    },
    {
      year: '2021',
      title: 'Green Campus Award',
      description: 'Environmental sustainability recognition',
      icon: '🌱',
    },
  ];

  const categories = [
    { icon: Award, title: 'Academic Awards', count: '250+', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, title: 'Leadership Programs', count: '500+', color: 'from-green-500 to-emerald-500' },
    { icon: BookOpen, title: 'Publications', count: '100+', color: 'from-purple-500 to-pink-500' },
    { icon: Zap, title: 'Innovation Projects', count: '75+', color: 'from-yellow-500 to-orange-500' },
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
          Achievements & <span className="gradient-text">Recognition</span>
        </motion.h1>
      </div>

      {/* Quick Stats */}
      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`glass-dark p-6 rounded-2xl text-center group hover:border-gold/50 transition-all`}
              >
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-3xl font-bold gradient-text mb-2">{cat.count}</p>
                <p className="text-light font-semibold">{cat.title}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title mb-12">Recent Highlights</h2>
          <div className="space-y-6">
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-6 rounded-2xl border-l-4 border-gold group hover:border-gold transition-all"
              >
                <div className="flex gap-6">
                  <div className="text-4xl flex-shrink-0">{achievement.icon}</div>
                  <div className="flex-1">
                    <p className="text-gold text-sm font-semibold">{achievement.year}</p>
                    <h3 className="text-xl font-bold text-light mb-2 group-hover:text-gold transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-light/60">{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
