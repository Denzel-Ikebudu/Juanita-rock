"use client";

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'About', href: '#about' },
    { name: 'The Book', href: '#book' },
    { name: 'Coaching', href: '#services' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-[var(--brand-plum)] fixed top-0 left-0 w-full z-50 border-b border-brand-plum/5"
    >
      <div className="w-full px-4 md:px-10">
        <div className="flex justify-between items-center h-20">
          
          {/* Name */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex-shrink-0 cursor-pointer"
          >
            <span className="font-serif text-2xl font-bold text-white">
              Juanita <span className="text-[var(--brand-sand)] italic">Elpaal Rock</span>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {links.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.5 }}
                className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-white hover:text-[var(--brand-plum)] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-gold transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
            <a href='https://wa.link/3r9khl' target="_blank">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-secondary rounded-0 px-4 py-2 uppercase tracking-tighter text-sm"
              >
                Book a Session
              </motion.button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-[var(--brand-plum)] focus:outline-none"
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-brand-surface border-t border-brand-plum/5 overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col space-y-6 py-10 px-6">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-serif text-3xl text-white hover:text-[var(--brand-plum)]"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <button className="btn btn-primary w-full py-4 rounded-0 uppercase font-bold">
                Book a Session
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;