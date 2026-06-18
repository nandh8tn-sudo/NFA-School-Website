'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = () => {
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const footerLinks = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Academics', href: '/academics' },
        { label: 'Admissions', href: '/admissions' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'News & Events', href: '/news-events' },
        { label: 'Faculty', href: '/faculty' },
        { label: 'Student Life', href: '/student-life' },
        { label: 'Achievements', href: '/achievements' },
      ],
    },
    {
      title: 'More',
      links: [
        { label: 'Career Guidance', href: '/career-guidance' },
        { label: 'Alumni Network', href: '/alumni' },
        { label: 'Downloads', href: '/downloads' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://www.facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://www.twitter.com', label: 'Twitter' },
    { icon: Instagram, href: 'https://www.instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://www.linkedin.com', label: 'LinkedIn' },
  ];

  const contactInfo = [
    { icon: MapPin, text: 'New Delhi, India' },
    { icon: Phone, text: '+91 (800) 123-4567' },
    { icon: Mail, text: 'info@nfa.edu' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-navy/80 to-black border-t border-gold/10">
      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        onClick={scrollToTop}
        type="button"
        className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 flex items-center justify-center transition-all group"
      >
        <ArrowUp size={20} className="text-gold group-hover:translate-y-[-3px] transition-transform" />
      </motion.button>

      <div className="section-padding">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link href="/" className="group flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-yellow-400 rounded-lg flex items-center justify-center">
                <span className="font-bold text-navy text-lg">NFS</span>
              </div>
              <span className="font-bold text-gold">NFS</span>
            </Link>
            <p className="text-light/60 text-sm leading-relaxed mb-6">
              Transforming lives through world-class education since 1999. Excellence in academics and holistic development.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <div key={idx} className="flex items-center space-x-3 text-light/60 text-sm hover:text-gold transition-colors cursor-pointer">
                    <Icon size={16} className="text-gold flex-shrink-0" />
                    <span>{info.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (idx + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-light font-bold mb-4 hover:text-gold transition-colors">
                {section.title}
              </h4>
              <div className="space-y-2">
                {section.links.map((link, lidx) => (
                  <Link
                    key={lidx}
                    href={link.href}
                    className="text-light/60 text-sm hover:text-gold transition-colors block"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="text-light font-bold mb-4">Newsletter</h4>
            <p className="text-light/60 text-sm mb-4">
              Subscribe to get latest updates and news from NFA.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSubscribed(false);
                }}
                className="flex-1 bg-navy/40 border border-gold/20 rounded-lg px-3 py-2 text-light placeholder-light/40 text-sm focus:outline-none focus:border-gold/40"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubscribe}
                type="button"
                className="px-4 py-2 bg-gold/20 hover:bg-gold/40 rounded-lg text-gold text-sm font-semibold transition-colors"
              >
                Subscribe
              </motion.button>
            </div>
            {subscribed && (
              <p className="mt-2 text-xs text-gold">Thanks for subscribing.</p>
            )}
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gold/10 py-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="flex gap-4"
          >
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-gold/10 hover:bg-gold/20 flex items-center justify-center transition-colors"
                  title={social.label}
                >
                  <Icon size={18} className="text-gold" />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Copyright */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-light/50 text-sm text-center"
          >
            &copy; 2024 National Future School. All rights reserved. | 
            <Link href="/privacy" className="text-gold hover:text-yellow-300 ml-2">
              Privacy Policy
            </Link>
            {' '}|{' '}
            <Link href="/terms" className="text-gold hover:text-yellow-300">
              Terms of Service
            </Link>
          </motion.p>

          {/* Accreditation */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            viewport={{ once: true }}
            className="flex gap-2"
          >
            <span className="text-light/50 text-xs">ISO Certified •</span>
            <span className="text-light/50 text-xs">CBSE Board •</span>
            <span className="text-light/50 text-xs">Cambridge Partner</span>
          </motion.div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </footer>
  );
};

export default Footer;
