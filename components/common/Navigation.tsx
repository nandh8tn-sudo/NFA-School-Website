'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X, Search, ChevronDown } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    {
      label: 'Academics',
      href: '/academics',
      submenu: [
        { label: 'Curriculum', href: '/academics/curriculum' },
        { label: 'Faculty', href: '/faculty' },
        { label: 'Programs', href: '/academics/programs' },
        { label: 'Online Learning', href: '/academics/online' },
      ],
    },
    { label: 'Campus Life', href: '/student-life' },
    { label: 'Admissions', href: '/admissions' },
    { label: 'News & Events', href: '/news-events' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'glass-dark backdrop-blur-md border-b border-gold/20 shadow-glow' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="group flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-yellow-400 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform">
              <span className="font-bold text-navy text-lg">NFS</span>
            </div>
            <span className="hidden sm:inline font-bold text-xl gradient-text">
              National Future School
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.submenu ? (
                  <button
                    className="px-3 py-2 text-light hover:text-gold transition-colors flex items-center space-x-1"
                    onClick={() => setActiveMega(activeMega === item.label ? null : item.label)}
                    type="button"
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={16} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="px-3 py-2 text-light hover:text-gold transition-colors flex items-center space-x-1"
                  >
                    {item.label}
                  </Link>
                )}

                {/* Mega Menu */}
                {item.submenu && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute left-0 mt-0 w-48 glass-dark backdrop-blur-lg rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
                  >
                    {item.submenu.map((subitem, idx) => (
                      <Link
                        key={idx}
                        href={subitem.href}
                        className="block px-4 py-3 text-light hover:bg-gold/10 hover:text-gold transition-all first:rounded-t-lg last:rounded-b-lg"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/contact" className="p-2 hover:bg-gold/10 rounded-lg transition-colors" title="Contact NFA">
              <Search size={20} className="text-gold" />
            </Link>
            <Link href="/admissions" className="px-6 py-2 bg-gradient-to-r from-gold to-yellow-400 text-navy font-semibold rounded-lg hover:shadow-glow transform hover:scale-105 transition-all">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gold/10 transition-colors"
            type="button"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-gold/20"
          >
            {navItems.map((item, index) => (
              <div key={index}>
                <Link
                  href={item.href}
                  className="block px-4 py-2 text-light hover:text-gold hover:bg-gold/5 transition-all rounded-lg"
                >
                  {item.label}
                </Link>
                {item.submenu && (
                  <div className="pl-4">
                    {item.submenu.map((subitem, idx) => (
                      <Link
                        key={idx}
                        href={subitem.href}
                        className="block px-4 py-2 text-sm text-light/70 hover:text-gold transition-all"
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;
