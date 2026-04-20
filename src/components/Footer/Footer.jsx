"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '#about' },
    { name: 'The Book', href: '#book' },
    { name: 'Services', href: '#services' },
  ];

  return (
    <footer className="bg-[var(--brand-plum)] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* TOP SECTION: THE COMMUNITY CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl mb-4 leading-tight">
              Become part of the <br />
              <span className="text-brand-gold italic">Fully Her Network</span>
            </h2>
            <p className="text-white/70 max-w-md text-sm leading-relaxed">
              A safe space for women seeking transformation, intentionality, and 
              soulful conversations. Join our WhatsApp channel for daily growth.
            </p>
          </div>
          
          <div className="lg:flex lg:justify-end">
            <motion.a
              href="https://chat.whatsapp.com/I4e6UgdF6WXCEsHtQyCafg?mode=gi_t"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 bg-brand-gold px-8 py-5 text-white font-bold uppercase tracking-widest text-sm shadow-2xl"
            >
              <MessageCircle size={20} />
              Join the Channel
              <ArrowRight size={18} />
            </motion.a>
          </div>
        </div>

        <div className="h-[1px] w-full bg-white/10 mb-16" />

        {/* MIDDLE SECTION: LINKS & SOCIALS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* 1. Quick Navigation */}
          <div>
            <h4 className="font-serif text-brand-gold text-lg mb-6">Navigation</h4>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="!no-underline text-white/60 hover:text-brand-gold transition-colors text-sm uppercase tracking-widest font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Contact & Socials */}
          <div>
            <h4 className="font-serif text-brand-gold text-lg mb-6">Connect</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:juanitagraced@gmail.com" className="!no-underline flex items-center gap-3 text-white/60 hover:text-white transition-colors group">
                <Mail size={18} className="text-brand-gold" />
                <span className="text-sm">juanitagraced@gmail.com</span>
              </a>
              
              {/* Bootstrap Icons for Socials */}
              <div className="flex gap-4 mt-2">
                <a href="https://www.instagram.com/_juanitaike?" className="!no-underline p-3 border border-white/10 hover:border-brand-gold hover:text-brand-gold transition-all flex items-center justify-center">
                  <i className="bi bi-instagram text-xl"></i>
                </a>
                <a href="https://www.linkedin.com/in/juanita-elpaalrock" className="p-3 border border-white/10 hover:border-brand-gold hover:text-brand-gold transition-all flex items-center justify-center">
                  <i className="bi bi-linkedin text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          {/* 3. Brand Statement */}
          <div className="md:text-right">
            <span className="font-serif text-2xl font-bold block mb-4 text-white">
              Juanita <span className="text-brand-gold italic">Elpaal Rock</span>
            </span>
            <p className="text-white/40 text-xs italic leading-relaxed">
              "Love isn't just a feeling we find,<br /> 
              but an art we practice every single day."
            </p>
          </div>
        </div>

        {/* BOTTOM SECTION: COPYRIGHT */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-white/30">
          <p>© {currentYear} Juanita Elpaal Rock. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <a href="#" className="!no-underline hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="!no-underline hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;