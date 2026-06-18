'use client';

import { motion } from 'framer-motion';
import { CheckCircle, Globe, Users, Brain, Target, Lightbulb } from 'lucide-react';

const WhyChooseNFA = () => {
  const features = [
    {
      icon: Brain,
      title: 'Advanced Curriculum',
      description: 'STEM-focused education with modern pedagogical approaches',
    },
    {
      icon: Users,
      title: 'Expert Faculty',
      description: 'Highly qualified educators with international experience',
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Exchange programs and partnerships with top universities worldwide',
    },
    {
      icon: Target,
      title: 'Student-Centric',
      description: 'Personalized learning paths tailored to each student',
    },
    {
      icon: Lightbulb,
      title: 'Innovation Labs',
      description: 'State-of-the-art facilities for research and creativity',
    },
    {
      icon: CheckCircle,
      title: 'Holistic Development',
      description: 'Sports, arts, and leadership development programs',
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
    <section id="why-choose-nfa" className="section-padding bg-gradient-to-b from-navy to-navy/50 scroll-mt-24">
      <h2 className="section-title">Why Choose NFA?</h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {features.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="glass-dark p-8 rounded-2xl group hover:border-gold/40 transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-yellow-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-7 h-7 text-navy" />
              </div>
              <h3 className="text-xl font-bold text-light mb-3 group-hover:text-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-light/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-16 glass-dark p-8 rounded-2xl border border-gold/20"
      >
        <div className="flex items-start space-x-6">
          <CheckCircle className="w-8 h-8 text-gold flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-2xl font-bold text-light mb-3">Proven Excellence</h3>
            <p className="text-light/70">
              With 25 years of educational excellence, NFA has consistently produced top performers.
              Our students have gained admission to prestigious universities worldwide, including Ivy League
              institutions, Oxford, Cambridge, and leading international universities.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default WhyChooseNFA;
