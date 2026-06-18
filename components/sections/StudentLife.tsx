'use client';

import { motion } from 'framer-motion';
import { Users, Trophy, Heart, Zap } from 'lucide-react';

const StudentLife = () => {
  const categories = [
    {
      title: 'Clubs & Societies',
      icon: Users,
      description: '50+ clubs ranging from tech to arts',
      items: ['Robotics Club', 'Debate Society', 'Art Circle', 'Science Club'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Sports Teams',
      icon: Trophy,
      description: 'Compete at national and international levels',
      items: ['Cricket', 'Basketball', 'Tennis', 'Swimming'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      title: 'House System',
      icon: Heart,
      description: 'Four competitive houses fostering teamwork',
      items: ['Phoenix House', 'Eagle House', 'Dragon House', 'Lion House'],
      color: 'from-red-500 to-pink-500',
    },
    {
      title: 'Leadership Programs',
      icon: Zap,
      description: 'Develop leadership and public speaking skills',
      items: ['Student Council', 'Mentorship', 'Public Speaking', 'Community Service'],
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy/50 to-navy">
      <h2 className="section-title">Student Life</h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {categories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-dark p-6 rounded-2xl group hover:border-gold/40 transition-all"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-light mb-2 group-hover:text-gold transition-colors">
                {category.title}
              </h3>
              <p className="text-light/60 text-sm mb-4">{category.description}</p>
              <div className="space-y-2">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gold rounded-full" />
                    <span className="text-light/70 text-xs">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Achievements Showcase */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {[
          { icon: '🏆', title: 'National Champions', value: '15+ Titles' },
          { icon: '🎖️', title: 'Awards & Recognition', value: '200+ This Year' },
          { icon: '🌟', title: 'Student Leaders', value: '500+ Active' },
        ].map((achievement, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-dark p-8 rounded-2xl text-center group hover:border-gold/50 transition-all"
          >
            <p className="text-5xl mb-3 group-hover:scale-125 transition-transform">{achievement.icon}</p>
            <h4 className="text-lg font-bold text-light mb-2">{achievement.title}</h4>
            <p className="text-2xl gradient-text font-bold">{achievement.value}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default StudentLife;
