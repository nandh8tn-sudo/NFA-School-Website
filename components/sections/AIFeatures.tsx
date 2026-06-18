'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Bot, X } from 'lucide-react';

const AIFeatures = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ [key: string]: Array<{ text: string; sender: 'user' | 'ai' }> }>({
    admission: [
      { text: 'Hello! How can I help with your admission inquiry?', sender: 'ai' },
    ],
    recommender: [
      { text: 'Hi! Let me help you find the perfect course for you.', sender: 'ai' },
    ],
    career: [
      { text: 'Welcome! Let\'s explore your career options.', sender: 'ai' },
    ],
    faq: [
      { text: 'Hi! Ask me anything about NFA. What would you like to know?', sender: 'ai' },
    ],
  });

  const aiServices = [
    {
      id: 'admission',
      title: 'AI Admission Assistant',
      description: 'Get instant answers about admissions process',
      icon: '🎓',
      color: 'from-blue-500 to-cyan-500',
      questions: ['Admission Process', 'Fees & Scholarships', 'Required Documents'],
    },
    {
      id: 'recommender',
      title: 'Smart Course Recommender',
      description: 'Find courses matching your interests',
      icon: '📚',
      color: 'from-purple-500 to-pink-500',
      questions: ['Science Tracks', 'Commerce Programs', 'Electives'],
    },
    {
      id: 'career',
      title: 'Career Guidance Assistant',
      description: 'Explore career paths and opportunities',
      icon: '💼',
      color: 'from-green-500 to-emerald-500',
      questions: ['Engineering', 'Medical', 'Commerce'],
    },
    {
      id: 'faq',
      title: 'FAQ Chatbot',
      description: 'Quick answers to common questions',
      icon: '❓',
      color: 'from-yellow-500 to-orange-500',
      questions: ['Campus Life', 'Timings', 'Activities'],
    },
  ];

  const handleSendMessage = (id: string, text = chatInput.trim()) => {
    if (!text) return;
    const currentMessages = messages[id];
    setMessages({
      ...messages,
      [id]: [
        ...currentMessages,
        { text, sender: 'user' },
        { text: 'Of course! I\'d be happy to provide more details about that topic. What specifically would you like to know?', sender: 'ai' },
      ],
    });
    setChatInput('');
  };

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="section-padding bg-gradient-to-b from-navy to-navy/50">
      <h2 className="section-title">AI-Powered Assistance</h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative mb-12 min-h-[360px] overflow-hidden rounded-2xl border border-gold/20 bg-navy shadow-glow"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=85')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />

        <div className="relative z-10 flex min-h-[360px] flex-col justify-between p-6 md:p-10">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-navy/60 px-4 py-2 text-sm font-semibold text-gold backdrop-blur-md">
              <Bot size={16} />
              Smart campus support
            </div>
            <h3 className="mb-4 text-3xl font-bold text-light md:text-5xl">
              Learning powered by intelligent assistance
            </h3>
            <p className="max-w-xl text-base leading-relaxed text-light/75 md:text-lg">
              Students and parents can explore admissions, courses, career paths, and campus life with guided AI help.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Instant replies', value: '24/7' },
              { label: 'Guided topics', value: '4' },
              { label: 'Student focused', value: 'AI' },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-gold/20 bg-navy/55 p-4 backdrop-blur-md"
              >
                <p className="text-2xl font-bold text-gold">{item.value}</p>
                <p className="text-sm text-light/65">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {aiServices.map((service, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            onClick={() => setActiveChat(activeChat === service.id ? null : service.id)}
            className={`glass-dark p-6 rounded-2xl cursor-pointer group hover:border-gold/40 transition-all transform hover:scale-105`}
          >
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <span className="text-2xl">{service.icon}</span>
            </div>
            <h3 className="text-lg font-bold text-light mb-2 group-hover:text-gold transition-colors">
              {service.title}
            </h3>
            <p className="text-light/60 text-sm mb-4">{service.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-gold text-xs">Launch Chat</span>
              <MessageCircle size={16} className="text-gold group-hover:scale-125 transition-transform" />
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Chat Modal */}
      {activeChat && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="fixed inset-0 z-50 flex items-end justify-end p-4 bg-black/50"
        >
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="w-full md:w-96 h-96 glass-dark rounded-2xl flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gold/20">
              <div className="flex items-center space-x-2">
                <Bot size={20} className="text-gold" />
                <span className="font-bold text-light">
                  {aiServices.find(s => s.id === activeChat)?.title}
                </span>
              </div>
              <button onClick={() => setActiveChat(null)} className="hover:bg-gold/10 p-1 rounded">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages[activeChat]?.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.sender === 'user'
                        ? 'bg-gold/20 text-light border border-gold/30'
                        : 'bg-navy/40 text-light/80 border border-gold/10'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Suggested Questions */}
            {messages[activeChat]?.length === 1 && (
              <div className="px-4 py-2 border-t border-gold/20 bg-navy/20">
                <p className="text-xs text-light/50 mb-2">Suggested topics:</p>
                <div className="space-y-1">
                  {aiServices.find(s => s.id === activeChat)?.questions.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSendMessage(activeChat, q)}
                      className="text-xs text-gold hover:text-yellow-300 transition-colors text-left"
                    >
                      • {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gold/20 flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    handleSendMessage(activeChat);
                  }
                }}
                className="flex-1 bg-navy/40 border border-gold/20 rounded-lg px-3 py-2 text-light placeholder-light/40 focus:outline-none focus:border-gold/40"
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage(activeChat)}
                type="button"
                className="w-10 h-10 bg-gold/20 hover:bg-gold/40 rounded-lg flex items-center justify-center transition-colors"
              >
                <Send size={16} className="text-gold" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Info Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        viewport={{ once: true }}
        className="glass-dark p-8 rounded-2xl border border-gold/20"
      >
        <h3 className="text-2xl font-bold text-light mb-4">24/7 AI Support</h3>
        <p className="text-light/70">
          Our AI-powered assistants are available round the clock to help with admissions, course recommendations,
          career guidance, and FAQs. Get instant answers to your questions anytime, anywhere!
        </p>
      </motion.div>
    </section>
  );
};

export default AIFeatures;
