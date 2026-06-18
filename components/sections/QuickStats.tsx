'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Award, Zap } from 'lucide-react';

const QuickStats = () => {
  const stats = [
    { icon: Users, number: '2500+', label: 'Active Students', color: 'from-blue-500 to-blue-600' },
    { icon: BookOpen, number: '150+', label: 'Courses Offered', color: 'from-green-500 to-green-600' },
    { icon: Award, number: '500+', label: 'Awards Won', color: 'from-purple-500 to-purple-600' },
    { icon: Zap, number: '100+', label: 'Faculty Members', color: 'from-orange-500 to-orange-600' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy/50 to-navy">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass p-6 rounded-2xl text-center group hover:border-gold/50 transition-all"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold gradient-text mb-2">{stat.number}</h3>
              <p className="text-light/70">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default QuickStats;
