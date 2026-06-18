'use client';

import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Aarav Patel',
      role: 'Class XII, Computer Science',
      text: 'NFA transformed my perspective on education. The personalized attention and world-class facilities helped me secure admission to MIT.',
      image: '👨‍🎓',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Class XII, Biology Stream',
      text: 'The faculty at NFA goes beyond textbooks. They inspire us to think critically and pursue our passions with confidence.',
      image: '👩‍🎓',
      rating: 5,
    },
    {
      name: 'Rajesh Kumar (Parent)',
      role: 'Father of Arjun',
      text: 'We have seen tremendous growth in Arjun both academically and personally. NFA truly cares about holistic development.',
      image: '👨‍💼',
      rating: 5,
    },
    {
      name: 'Dr. Meera Gupta',
      role: 'Physics Teacher',
      text: 'Teaching at NFA is incredibly rewarding. The institution provides resources and support for innovative pedagogy.',
      image: '👩‍🏫',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      role: 'Class X, Sports Captain',
      text: 'The balance between academics and sports at NFA is perfect. I developed leadership skills through various programs.',
      image: '👨‍🏫',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy to-navy/50">
      <h2 className="section-title">What Others Say</h2>

      <div className="relative max-w-6xl mx-auto">
        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {getVisibleTestimonials().map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-dark p-6 rounded-2xl group hover:border-gold/50 transition-all"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              {/* Text */}
              <p className="text-light/80 mb-4 italic">&quot;{testimonial.text}&quot;</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.image}</div>
                <div>
                  <p className="font-bold text-light">{testimonial.name}</p>
                  <p className="text-gold text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-colors"
          >
            <ChevronLeft size={20} className="text-gold" />
          </motion.button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.2 }}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-gold w-8' : 'bg-gold/30'
                }`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-colors"
          >
            <ChevronRight size={20} className="text-gold" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
