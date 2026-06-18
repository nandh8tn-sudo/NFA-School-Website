'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Microscope, Code, Dumbbell, Music, Utensils, Wifi } from 'lucide-react';

const CampusFacilities = () => {
  const facilities = [
    {
      icon: Microscope,
      title: 'Advanced Science Labs',
      description: 'State-of-the-art laboratories for Physics, Chemistry, Biology, and Biotechnology research',
      features: ['Electron Microscope', 'Advanced Equipment', 'Research Collaboration'],
      image: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: Code,
      title: 'Tech Innovation Hub',
      description: 'Cutting-edge computer labs with AI, Robotics, and Programming facilities',
      features: ['Gaming PCs', 'Coding Labs', 'AI Research Center'],
      image: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20',
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      description: 'Olympic-standard sports facilities with indoor and outdoor courts',
      features: ['Basketball', 'Badminton', 'Swimming Pool', 'Gym'],
      image: 'bg-gradient-to-br from-green-500/20 to-emerald-500/20',
    },
    {
      icon: Music,
      title: 'Arts & Performance Hall',
      description: 'Fully equipped auditorium and studios for music, dance, and theater',
      features: ['Recording Studio', 'Dance Studio', 'Amphitheater'],
      image: 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20',
    },
    {
      icon: Utensils,
      title: 'Dining & Wellness',
      description: 'Nutritious meals with international cuisine and wellness programs',
      features: ['Organic Produce', 'Multi-Cuisine', 'Health Programs'],
      image: 'bg-gradient-to-br from-red-500/20 to-pink-500/20',
    },
    {
      icon: Wifi,
      title: 'Digital Infrastructure',
      description: 'High-speed internet and smart classrooms throughout campus',
      features: ['5G Network', 'Smart Boards', 'Digital Library'],
      image: 'bg-gradient-to-br from-indigo-500/20 to-blue-500/20',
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="campus-facilities" className="section-padding bg-gradient-to-b from-navy/50 to-navy scroll-mt-24">
      <h2 className="section-title">Campus Facilities</h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {facilities.map((facility, idx) => {
          const Icon = facility.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className={`glass-dark rounded-2xl overflow-hidden group hover:border-gold/40 transition-all cursor-pointer`}
            >
              {/* Facility Image/Icon Area */}
              <div className={`h-40 ${facility.image} flex items-center justify-center`}>
                <Icon className="w-20 h-20 text-gold/40 group-hover:text-gold/60 transition-colors" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-light mb-2 group-hover:text-gold transition-colors">
                  {facility.title}
                </h3>
                <p className="text-light/60 text-sm mb-4">{facility.description}</p>

                {/* Features */}
                <div className="space-y-2">
                  {facility.features.map((feature, fidx) => (
                    <div key={fidx} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gold rounded-full" />
                      <span className="text-light/70 text-xs">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover CTA */}
                <Link
                  href="/facilities"
                  className="mt-4 inline-flex text-gold text-sm font-semibold group-hover:text-gold/80 transition-colors hover:translate-x-1"
                >
                  Learn More →
                </Link>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Virtual Tour CTA */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-12 glass-dark p-8 rounded-2xl text-center border border-gold/20"
      >
        <h3 className="text-2xl font-bold text-light mb-4">Experience Our Campus</h3>
        <p className="text-light/70 mb-6 max-w-2xl mx-auto">
          Take a 360° virtual tour of our state-of-the-art facilities and see what makes NFA unique
        </p>
        <Link
          href="/facilities"
          className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold rounded-lg neon-glow hover:scale-105 active:scale-95 transition-all"
        >
          Start Virtual Tour
        </Link>
      </motion.div>
    </section>
  );
};

export default CampusFacilities;
