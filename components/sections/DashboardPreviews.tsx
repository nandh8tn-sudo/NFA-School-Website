'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { BarChart3, Users, Calendar, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';

const DashboardPreviews = () => {
  const dashboards = [
    {
      title: 'Student Portal',
      icon: '📱',
      color: 'from-blue-500 to-cyan-500',
      features: [
        { icon: TrendingUp, label: 'Academic Progress', value: 'View grades & performance' },
        { icon: Calendar, label: 'Class Schedule', value: 'Daily timetable & events' },
        { icon: FileText, label: 'Assignments', value: '12 pending assignments' },
        { icon: Download, label: 'Resources', value: 'Study materials & notes' },
      ],
    },
    {
      title: 'Parent Portal',
      icon: '👨‍👩‍👧',
      color: 'from-purple-500 to-pink-500',
      features: [
        { icon: BarChart3, label: 'Progress Report', value: 'Real-time performance tracking' },
        { icon: AlertCircle, label: 'Notifications', value: '5 new messages' },
        { icon: Calendar, label: 'Events', value: 'Upcoming meetings & events' },
        { icon: CheckCircle, label: 'Attendance', value: '98% attendance rate' },
      ],
    },
    {
      title: 'Teacher Dashboard',
      icon: '👨‍🏫',
      color: 'from-green-500 to-emerald-500',
      features: [
        { icon: Users, label: 'Class Management', value: 'Manage 120 students' },
        { icon: FileText, label: 'Grade Book', value: 'Mark assignments & grades' },
        { icon: Calendar, label: 'Lesson Plans', value: 'Schedule & resources' },
        { icon: TrendingUp, label: 'Analytics', value: 'Class performance metrics' },
      ],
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
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy to-navy/50">
      <h2 className="section-title">Digital Learning Dashboards</h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8"
      >
        {dashboards.map((dashboard, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className={`glass-dark rounded-2xl overflow-hidden group hover:border-gold/40 transition-all`}
          >
            {/* Header */}
            <div className={`h-24 bg-gradient-to-br ${dashboard.color} p-6 flex items-center justify-between`}>
              <div>
                <p className="text-4xl mb-2">{dashboard.icon}</p>
                <h3 className="text-lg font-bold text-white">{dashboard.title}</h3>
              </div>
              <BarChart3 className="w-12 h-12 text-white/30" />
            </div>

            {/* Features */}
            <div className="p-6 space-y-4">
              {dashboard.features.map((feature, fidx) => {
                const FeatureIcon = feature.icon;
                return (
                  <motion.div
                    key={fidx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: fidx * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gold/5 transition-colors"
                  >
                    <FeatureIcon className="w-5 h-5 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-light text-sm">{feature.label}</p>
                      <p className="text-light/60 text-xs">{feature.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gold/20 flex items-center justify-between">
              <span className="text-gold text-xs font-semibold">Full Access</span>
              <Link
                href="/academics/online"
                className="text-gold text-sm font-semibold group-hover:text-gold/80 transition-colors hover:translate-x-1"
              >
                Explore →
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Special Features */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        {[
          {
            title: 'Attendance Tracker',
            description: 'Real-time attendance monitoring with instant alerts',
            metrics: ['Daily Tracking', 'Absence Alerts', 'Leave Management'],
          },
          {
            title: 'Assignment Manager',
            description: 'Streamlined assignment submission and feedback system',
            metrics: ['Online Submission', 'Auto-grading', 'Performance Analytics'],
          },
        ].map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass-dark p-6 rounded-2xl group hover:border-gold/40 transition-all"
          >
            <h4 className="text-lg font-bold text-light mb-2 group-hover:text-gold transition-colors">
              {feature.title}
            </h4>
            <p className="text-light/60 text-sm mb-4">{feature.description}</p>
            <div className="space-y-2">
              {feature.metrics.map((metric, midx) => (
                <div key={midx} className="flex items-center space-x-2">
                  <CheckCircle size={16} className="text-gold" />
                  <span className="text-light/70 text-xs">{metric}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

// Add missing imports
import { FileText, Download } from 'lucide-react';

export default DashboardPreviews;
