'use client';

import { motion } from 'framer-motion';
import { Microscope, Code, Dumbbell, Music, Wifi, Library } from 'lucide-react';

export default function FacilitiesPage() {
  const facilities = [
    {
      icon: Microscope,
      title: 'Science Laboratories',
      description: 'State-of-the-art labs equipped with advanced research equipment',
      features: ['Physics Lab', 'Chemistry Lab', 'Biology Lab', 'Biotechnology Lab'],
      specs: 'Temperature controlled, Digital equipment, 24/7 access',
    },
    {
      icon: Code,
      title: 'Technology & Innovation Hub',
      description: 'Advanced computing facilities for AI, Robotics, and Programming',
      features: ['AI Lab', 'Robotics Lab', 'Coding Studio', 'Game Development Lab'],
      specs: 'High-spec computers, VR equipment, 3D printers',
    },
    {
      icon: Library,
      title: 'Digital Library',
      description: 'Extensive collection of books, journals, and digital resources',
      features: ['500K+ Books', '200+ Journals', 'Online Database', 'Study Spaces'],
      specs: 'Smart library system, Audio-visual resources',
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      description: 'Olympic-standard facilities for various sports',
      features: ['Basketball Court', 'Badminton Court', 'Tennis Court', 'Swimming Pool'],
      specs: 'Professional coaching, Modern equipment',
    },
    {
      icon: Music,
      title: 'Performing Arts Center',
      description: 'Studios and auditorium for music, dance, and theater',
      features: ['Recording Studio', 'Dance Studio', 'Theater', 'Practice Rooms'],
      specs: 'Professional sound system, Acoustic design',
    },
    {
      icon: Wifi,
      title: 'Smart Campus Infrastructure',
      description: 'High-speed internet and smart classroom technology',
      features: ['5G Network', 'Interactive Boards', 'Learning Management System', 'Digital Classrooms'],
      specs: 'Cloud integration, Real-time collaboration tools',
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
          World-Class <span className="gradient-text">Facilities</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-light/70 max-w-2xl mx-auto"
        >
          Experience education in an environment designed for excellence and innovation
        </motion.p>
      </div>

      {/* Facilities Grid */}
      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((facility, idx) => {
            const Icon = facility.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-8 rounded-2xl group hover:border-gold/40 transition-all"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-yellow-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-navy" />
                </div>
                <h3 className="text-2xl font-bold text-light mb-3 group-hover:text-gold transition-colors">
                  {facility.title}
                </h3>
                <p className="text-light/70 mb-4">{facility.description}</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-gold text-sm font-semibold mb-2">Amenities:</p>
                    <ul className="space-y-1">
                      {facility.features.map((feature, fidx) => (
                        <li key={fidx} className="text-light/60 text-sm flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-4 border-t border-gold/20">
                    <p className="text-light/60 text-xs italic">{facility.specs}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
