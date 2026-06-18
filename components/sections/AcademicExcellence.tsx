'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AcademicExcellence = () => {
  // Sample data for academic performance
  const performanceData = [
    { subject: 'Mathematics', score: 95, target: 90 },
    { subject: 'Science', score: 92, target: 90 },
    { subject: 'English', score: 88, target: 85 },
    { subject: 'History', score: 90, target: 85 },
    { subject: 'Languages', score: 93, target: 88 },
  ];

  const placementData = [
    { name: 'Universities', value: 85 },
    { name: 'Professional Programs', value: 10 },
    { name: 'International', value: 5 },
  ];

  const enrollmentData = [
    { year: '2020', students: 1800 },
    { year: '2021', students: 2100 },
    { year: '2022', students: 2300 },
    { year: '2023', students: 2500 },
    { year: '2024', students: 2800 },
  ];

  const COLORS = ['#d4af37', '#ffd700', '#ffed4e'];

  return (
    <section className="section-padding bg-gradient-to-b from-navy to-navy/50">
      <h2 className="section-title">Academic Excellence</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Performance Chart */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-dark p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-light mb-6">Student Performance Metrics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(212, 175, 55, 0.1)" />
              <XAxis dataKey="subject" stroke="rgba(248, 249, 250, 0.5)" />
              <YAxis stroke="rgba(248, 249, 250, 0.5)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(10, 20, 40, 0.8)', 
                  border: '1px solid #d4af37',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar dataKey="score" fill="#d4af37" radius={[8, 8, 0, 0]} />
              <Bar dataKey="target" fill="#ffd700" radius={[8, 8, 0, 0]} opacity={0.6} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Enrollment Growth */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-dark p-8 rounded-2xl"
        >
          <h3 className="text-2xl font-bold text-light mb-6">Enrollment Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(212, 175, 55, 0.1)" />
              <XAxis dataKey="year" stroke="rgba(248, 249, 250, 0.5)" />
              <YAxis stroke="rgba(248, 249, 250, 0.5)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(10, 20, 40, 0.8)', 
                  border: '1px solid #d4af37',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="students" stroke="#d4af37" strokeWidth={3} dot={{ fill: '#ffd700', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* University Placements */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {/* Pie Chart */}
        <div className="glass-dark p-8 rounded-2xl lg:col-span-1">
          <h3 className="text-xl font-bold text-light mb-6">Placement Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={placementData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {placementData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats Cards */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { number: '98%', label: 'University Placement Rate', icon: '🎓' },
            { number: '50+', label: 'Universities in Top 100', icon: '🌍' },
            { number: '$2M+', label: 'Total Scholarships Awarded', icon: '💰' },
            { number: '1000+', label: 'Alumni in Top Companies', icon: '🏢' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-dark p-6 rounded-xl text-center group hover:border-gold/50 transition-all"
            >
              <p className="text-4xl mb-2 group-hover:scale-110 transition-transform">{stat.icon}</p>
              <p className="text-3xl font-bold gradient-text mb-2">{stat.number}</p>
              <p className="text-light/60 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AcademicExcellence;
