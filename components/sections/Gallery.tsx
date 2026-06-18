'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['all', 'academics', 'sports', 'events', 'facilities', 'student-life'];

  const images = [
    { id: 1, category: 'academics', title: 'Science Lab Session', height: 'h-64' },
    { id: 2, category: 'sports', title: 'Basketball Tournament', height: 'h-80' },
    { id: 3, category: 'events', title: 'Annual Sports Day', height: 'h-72' },
    { id: 4, category: 'facilities', title: 'Modern Campus', height: 'h-64' },
    { id: 5, category: 'academics', title: 'Coding Competition', height: 'h-80' },
    { id: 6, category: 'student-life', title: 'Student Discussions', height: 'h-72' },
    { id: 7, category: 'events', title: 'Cultural Festival', height: 'h-64' },
    { id: 8, category: 'facilities', title: 'Library & Study', height: 'h-72' },
    { id: 9, category: 'sports', title: 'Badminton Court', height: 'h-80' },
    { id: 10, category: 'student-life', title: 'Club Activities', height: 'h-64' },
    { id: 11, category: 'academics', title: 'Classroom Interaction', height: 'h-72' },
    { id: 12, category: 'events', title: 'Graduation Ceremony', height: 'h-80' },
  ];

  const filteredImages = activeCategory === 'all'
    ? images
    : images.filter(img => img.category === activeCategory);

  const previousImage = () => {
    if (selectedImage === null) return;
    setSelectedImage(selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1);
  };

  const nextImage = () => {
    if (selectedImage === null) return;
    setSelectedImage((selectedImage + 1) % filteredImages.length);
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy/50 to-navy">
      <h2 className="section-title">Gallery & Moments</h2>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-3 mb-12"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-gold to-yellow-400 text-navy'
                : 'glass hover:border-gold/50'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
          </motion.button>
        ))}
      </motion.div>

      {/* Masonry Gallery */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 auto-rows-max"
      >
        <AnimatePresence>
          {filteredImages.map((image, idx) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(idx)}
              className={`${image.height} group relative rounded-2xl overflow-hidden cursor-pointer glass hover:border-gold/50 transition-all`}
            >
              {/* Image Placeholder */}
              <div className={`w-full h-full bg-gradient-to-br from-gold/20 to-yellow-400/20 flex items-center justify-center`}>
                <div className="text-center">
                  <p className="text-4xl mb-2">
                    {['📚', '🏀', '🎉', '🏛️', '💻', '👥'][idx % 6]}
                  </p>
                  <p className="text-light/70 text-sm">{image.title}</p>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div>
                  <p className="text-light font-bold">{image.title}</p>
                  <p className="text-light/60 text-xs">Click to expand</p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              {/* Image */}
              <div className="w-full h-96 md:h-[500px] bg-gradient-to-br from-gold/30 to-yellow-400/30 rounded-2xl flex items-center justify-center relative">
                <p className="text-6xl">{['📚', '🏀', '🎉', '🏛️', '💻', '👥'][selectedImage % 6]}</p>
                <p className="absolute bottom-4 left-4 text-light font-bold">
                  {filteredImages[selectedImage]?.title}
                </p>
              </div>

              {/* Controls */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-colors"
              >
                <X size={20} className="text-gold" />
              </button>

              <button
                onClick={previousImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={20} className="text-gold" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-colors"
              >
                <ChevronRight size={20} className="text-gold" />
              </button>

              {/* Counter */}
              <div className="text-center text-gold text-sm mt-4">
                {selectedImage + 1} / {filteredImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Load More */}
      <div className="text-center">
        <Link
          href="/student-life"
          className="inline-flex items-center justify-center px-8 py-3 border-2 border-gold/40 text-gold font-bold rounded-lg hover:bg-gold/10 hover:scale-105 active:scale-95 transition-all"
        >
          Load More Photos
        </Link>
      </div>
    </section>
  );
};

export default Gallery;
