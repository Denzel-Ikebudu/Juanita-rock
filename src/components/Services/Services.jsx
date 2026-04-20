"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Coffee, Users, CheckCircle, MessageCircle, Sparkles } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Clarity Coaching",
      subtitle: "For Single Women",
      description: "Move from confusion and heartbreak into a place of wholeness. We focus on inner work, identifying red flags, and preparing you for a love built on purpose.",
      icon: <Sparkles className="text-brand-gold" size={32} />,
      features: ["Heartbreak Recovery", "Intentional Dating Strategy", "Identity & Wholeness"],
      cta: "Apply for Coaching",
      href: 'https://wa.link/3r9khl',
    },
    {
      title: "Relationship Consultancy",
      subtitle: "For Couples & Marriage",
      description: "Professional guidance for couples looking to reconnect. We use evidence-based tools and faith-rooted wisdom to strengthen your foundation.",
      icon: <Heart className="text-brand-gold" size={32} />,
      features: ["Conflict Resolution", "Communication Mastery", "Pre-marital Counseling"],
      cta: "Book a Consultation",
      href: 'https://wa.link/3r9khl'
    },
    {
      title: "Join our Community",
      subtitle: "Fully Her Network",
      description: "Tailored sessions for organizations, churches, or private groups. Engaging conversations on modern intimacy, faith, and intentional living.",
      icon: <Users className="text-brand-gold" size={32} />,
      features: ["Keynote Speaking", "Private Workshops", "Panel Hosting"],
      cta: "Join the Network",
      href: "https://chat.whatsapp.com/I4e6UgdF6WXCEsHtQyCafg?mode=gi_t"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="pt-32 pb-20 bg-[var(--brand-plum)] min-h-screen overflow-hidden" id='services'>
      {/* Header Section */}
      <section className="px-6 md:px-10 text-center mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs"
        >
          Your Journey to Relationship and Marital Bliss
        </motion.span>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-5xl md:text-7xl text-white mt-4 mb-6"
        >
          How We Work <span className="italic text-brand-gold">Together.</span>
        </motion.h1>
        <p className="max-w-2xl mx-auto text-lg text-white leading-relaxed">
          Whether you are navigating the season of singleness or looking to fortify your marriage, 
          there is a path designed for your specific journey.
        </p>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white p-10 shadow-2xl shadow-brand-plum/5 relative group border-b-8 border-transparent hover:border-brand-plum transition-all duration-500"
            >
              <div className="mb-8">{service.icon}</div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-2 block">
                {service.subtitle}
              </span>
              <h3 className="font-serif text-3xl text-brand-plum mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-sm">
                {service.description}
              </p>
              
              <ul className="space-y-3 mb-10">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm font-semibold text-brand-plum/80">
                    <CheckCircle size={14} className="text-brand-gold" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a href={service.href} target='_blank'>
                <button className="w-full py-4 border border-brand-plum text-brand-plum uppercase text-xs font-bold tracking-widest hover:bg-brand-plum transition-all duration-300">
                  {service.cta}
                </button>
              </a>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Faith-Rooted Section / Method */}
      <section className="mt-32 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <div className="p-12 md:p-20 bg-brand-plum text-white relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative z-10"
          >
            <MessageCircle className="mx-auto mb-6 text-brand-gold" size={40} />
            <h2 className="font-serif text-3xl md:text-5xl mb-6">The "Intentional Love" Method</h2>
            <p className="text-lg opacity-80 leading-relaxed mb-10">
              My coaching isn't just about finding a partner—it's about becoming the woman 
              who is ready for the marriage God has for her. We focus on three pillars: 
              <span className="text-brand-gold italic"> Clarity, Wholeness, and Intention.</span>
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-10 opacity-70">
              <div className="text-sm uppercase tracking-widest font-bold">01. Faith-Rooted</div>
              <div className="text-sm uppercase tracking-widest font-bold">02. Soul-Driven</div>
              <div className="text-sm uppercase tracking-widest font-bold">03. Practical Tools</div>
            </div>
          </motion.div>
          {/* Decorative element */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        </div>
      </section>
    </div>
  );
};

export default Services;