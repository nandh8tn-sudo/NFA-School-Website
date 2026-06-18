'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Brain, ChevronDown, Sparkles } from 'lucide-react';

// Particle component
const Particle = ({ index }: { index: number }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  const randomDuration = 20 + Math.random() * 20;
  const randomDelay = Math.random() * 5;
  const size = 2 + Math.random() * 4;
  const opacity = 0.3 + Math.random() * 0.5;

  return (
    <motion.div
      className="absolute rounded-full bg-gold"
      style={{
        width: size,
        height: size,
        left: `${randomX}%`,
        top: `${randomY}%`,
        opacity,
      }}
      animate={{
        y: [0, -1600],
        opacity: [opacity, 0],
      }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: 'linear',
      }}
      key={index}
    />
  );
};

// Floating shape component
const FloatingShape = ({ shape, delay }: { shape: string; delay: number }) => {
  return (
    <motion.div
      animate={{
        y: [0, -30, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={`absolute opacity-10 ${shape}`}
    />
  );
};

// Typing text effect
const TypingText = ({ text, speed = 100 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setDisplayedText(text.substring(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span className="border-r-2 border-gold pr-1">
      {displayedText}
    </span>
  );
};

// Scroll indicator component
const ScrollIndicator = () => {
  return (
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
    >
      <div className="flex flex-col items-center space-y-2">
        <span className="text-gold text-sm font-light">Scroll to explore</span>
        <ChevronDown size={24} className="text-gold" />
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  // Parallax scrolling effect
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          setOffset(window.scrollY * 0.5);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden py-24"
    >
      {/* Picture Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1920&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-navy/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/25 via-navy/55 to-navy" />
      </div>

      {/* Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <Particle key={i} index={i} />
        ))}
      </div>

      {/* Floating Shapes */}
      <FloatingShape shape="w-64 h-64 border-2 border-gold rounded-full" delay={0} />
      <FloatingShape shape="w-96 h-96 border-2 border-gold/50 rounded-full absolute top-20 right-20" delay={2} />
      <FloatingShape shape="w-48 h-48 border-2 border-gold/30 transform -rotate-45 absolute bottom-32 left-20" delay={4} />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ transform: `translateY(${offset}px)` }}
        className="relative z-10 grid w-full max-w-7xl items-center gap-10 px-4 md:grid-cols-[1.05fr_0.95fr] lg:px-8"
      >
        <div className="text-center md:text-left">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy/55 px-4 py-2 text-sm font-semibold text-gold backdrop-blur-md">
            <Sparkles size={16} />
            AI enhanced school experience
          </div>

          {/* Main Heading with Typing Effect */}
          <h1 className="mb-6 text-5xl font-bold text-light md:text-7xl">
            Welcome to <span className="gradient-text">
              <TypingText text="National Future School" speed={80} />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-4 text-lg font-light text-light/75 md:text-2xl">
            Students studying, playing, thinking, and growing with modern AI-powered support
          </p>

          {/* Tagline */}
          <p className="mb-12 text-base font-light text-gold md:text-lg">
            Transforming Lives Through World-Class Education
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row md:justify-start">
            <Link
              href="/admissions"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold rounded-lg neon-glow transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] active:scale-95"
            >
              Apply Now
            </Link>

            <Link
              href="#campus-facilities"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-lg hover:bg-gold/10 hover:scale-105 hover:border-gold active:scale-95 transition-all"
            >
              Take Virtual Tour
            </Link>

            <Link
              href="#why-choose-nfa"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-lg hover:bg-gold/10 hover:scale-105 hover:border-gold active:scale-95 transition-all"
            >
              Learn More
            </Link>
          </div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mx-auto mt-12 grid max-w-2xl grid-cols-3 gap-5 md:mx-0 md:gap-8"
          >
            {[
              { number: '25+', label: 'Years of Excellence' },
              { number: '5000+', label: 'Alumni Success Stories' },
              { number: '98%', label: 'University Placement' },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-xl border border-gold/15 bg-navy/45 p-3 text-center backdrop-blur-md">
                <p className="mb-2 text-3xl font-bold gradient-text md:text-4xl">{stat.number}</p>
                <p className="text-xs text-light/65 md:text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative hidden min-h-[520px] md:block">
          <div className="absolute left-8 top-0 h-[58%] w-[68%] overflow-hidden rounded-2xl border border-gold/20 bg-navy shadow-glow">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-sm font-semibold text-gold">Studying Together</p>
              <p className="text-xl font-bold text-light">Collaborative AI learning</p>
            </div>
          </div>

          <div className="absolute bottom-8 right-0 h-[50%] w-[62%] overflow-hidden rounded-2xl border border-gold/20 bg-navy shadow-glow">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1000&q=85')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-sm font-semibold text-gold">Playing & Growing</p>
              <p className="text-xl font-bold text-light">Balanced campus life</p>
            </div>
          </div>

          <div className="absolute right-10 top-24 w-56 rounded-2xl border border-gold/25 bg-navy/80 p-5 shadow-glow backdrop-blur-md">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/20">
              <Brain className="text-gold" size={26} />
            </div>
            <p className="text-sm font-semibold text-gold">Thinking Smarter</p>
            <p className="mt-1 text-sm leading-relaxed text-light/70">
              AI guidance helps every student ask better questions and find better paths.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <ScrollIndicator />

      {/* Gradient Overlay Bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
    </div>
  );
};

export default Hero;
