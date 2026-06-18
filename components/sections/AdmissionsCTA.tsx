'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, FileText, CheckCircle } from 'lucide-react';

const AdmissionsCTA = () => {
  const steps = [
    {
      icon: FileText,
      step: '01',
      title: 'Submit Application',
      description: 'Fill out our online application form with your details',
    },
    {
      icon: Calendar,
      step: '02',
      title: 'Schedule Interview',
      description: 'Attend entrance exam and personal interview',
    },
    {
      icon: CheckCircle,
      step: '03',
      title: 'Get Admitted',
      description: 'Receive admission offer and complete enrollment',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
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
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-light mb-6">
          Ready to Join <span className="gradient-text">NFA?</span>
        </h2>
        <p className="text-lg text-light/70 mb-8">
          Take the first step towards an exceptional educational experience. Admissions are open year-round.
        </p>
      </motion.div>

      {/* Admission Process */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
      >
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative"
            >
              {/* Connecting Line */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-8 w-16 h-1 bg-gradient-to-r from-gold/50 to-transparent" />
              )}

              <div className="glass-dark p-8 rounded-2xl group hover:border-gold/40 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-yellow-400 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-navy" />
                  </div>
                  <span className="text-3xl font-bold gradient-text">{step.step}</span>
                </div>
                <h3 className="text-xl font-bold text-light mb-2 group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                <p className="text-light/60">{step.description}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="glass-dark p-12 rounded-2xl border border-gold/20 text-center"
      >
        <h3 className="text-3xl font-bold text-light mb-6">Start Your Journey Today</h3>
        <p className="text-light/70 mb-8 max-w-2xl mx-auto">
          Unlock your potential with our comprehensive educational programs and world-class facilities.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-navy font-bold rounded-lg neon-glow transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] active:scale-95"
          >
            Apply Now
          </Link>

          <Link
            href="mailto:admissions@nfa.edu?subject=Request%20Prospectus"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-lg hover:bg-gold/10 hover:scale-105 hover:border-gold active:scale-95 transition-all"
          >
            Request Prospectus
          </Link>

          <Link
            href="mailto:admissions@nfa.edu?subject=Schedule%20Campus%20Visit"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-gold/40 text-gold font-bold rounded-lg hover:bg-gold/10 hover:scale-105 hover:border-gold active:scale-95 transition-all"
          >
            Schedule Visit
          </Link>
        </div>

        {/* Contact Info */}
        <div className="mt-8 pt-8 border-t border-gold/20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: '📞', label: 'Phone', value: '+91 (800) 123-4567' },
            { icon: '📧', label: 'Email', value: 'admissions@nfa.edu' },
            { icon: '📍', label: 'Location', value: 'New Delhi, India' },
          ].map((info, idx) => (
            <div key={idx}>
              <p className="text-2xl mb-2">{info.icon}</p>
              <p className="text-light/60 text-xs">{info.label}</p>
              <p className="text-gold font-semibold">{info.value}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AdmissionsCTA;
