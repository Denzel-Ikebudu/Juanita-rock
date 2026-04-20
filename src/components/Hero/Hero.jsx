"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div 
        className="absolute inset-0 -z-10" 
        style={{ background: 'var(--gold-gradient)', opacity: 0.9 }} 
      />
      
      {/* Animated Decorative "Shimmer" */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0],
          opacity: [0.3, 0.5, 0.3] 
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute top-0 left-0 w-full h-full bg-white/20 blur-[120px] -z-10"
      />

      <div className="w-full px-4 md:px-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Text Side */}
          <div className="w-full lg:w-1/2 text-left">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <h1 className="font-serif text-5xl md:text-8xl text-brand-plum leading-[1.1] mb-6">
                Are you ready to build a <br />
                <span className="italic">love that lasts?</span>
              </h1>
              
              <p className="font-sans text-lg md:text-xl text-brand-plum/80 max-w-lg mb-10 leading-relaxed">
                Juanita Elpaal Rock provides solid blueprint for lasting relationships and marriage. 
                Through Coaching and Expert Consultancy and practical tools.
              </p>

              <div className="flex flex-col sm:flex-row gap-5">
                <a href="https://wa.link/3r9khl" target="_blank">
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn btn-primary rounded-0 px-5 py-3 uppercase tracking-widest font-bold shadow-2xl"
                  >
                    Book a Session
                  </motion.button>
                </a>
                <a className='flex items-center' href="#about">
                  <button className="flex items-center gap-3 font-bold uppercase tracking-widest text-sm text-brand-plum group">
                    About the Author 
                    <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                      <ArrowRight size={18} />
                    </motion.span>
                  </button>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Portrait Side */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative group"
            >
              {/* Subtle gold shadow behind the image */}
              <div className="absolute inset-0 translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6" />
              
              <img 
                src="/author-photo.jpg" 
                alt="Juanita Elpaal Rock" 
                className="w-full max-w-md md:max-w-lg shadow-2xl border border-black rounded-xl object-cover"
              />
              
              {/* The Book Title Overlay */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute -bottom-6 -left-6 bg-white p-6 shadow-2xl"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-brand-gold font-bold mb-1">Latest Release</p>
                <p className="font-serif text-2xl text-brand-plum leading-none">30 Days Relationship Journal</p>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;