"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="pt-32 pb-20 bg-brand-surface min-h-screen" id="about">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative group">
              {/* Decorative Frame */}
              <div className="absolute -inset-3 border border-brand-gold/30 rounded-sm -z-10 translate-x-3 translate-y-3" />
              
              <div className="overflow-hidden bg-brand-plum">
                <img 
                  src="/author-photo.jpg" 
                  alt="Juanita Elpaal Rock" 
                  className="w-full h-auto object-cover opacity-90 transition-all duration-1000"
                />
              </div>

              {/* Small Label */}
              <div className="absolute top-8 -left-8 bg-brand-plum text-white py-2 px-6 rotate-[-90deg] hidden md:block">
                <span className="text-[10px] uppercase tracking-[0.4em] font-bold">The Author</span>
              </div>
            </div>
          </motion.div>

          {/* Text Side - The Write-up */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              {/* Introduction */}
              <h1 className="font-serif text-4xl md:text-6xl text-brand-plum mb-8 leading-tight">
                I'm Juanita <span className="text-brand-gold italic">Elpaal Rock</span>
              </h1>
              
              <div className="space-y-6 text-lg md:text-xl text-brand-plum/90 leading-relaxed font-sans">
                <p className="font-bold uppercase">
                  Relationship coach, Marriage consultant and author of <span className="italic">Love That Lasts.</span>
                </p>

                <p>
                  I help single women move from confusion and heartbreak into a place of clarity, wholeness, and intentional love. 
                  Through faith-rooted coaching, honest conversations, and practical tools, I guide women through the inner work 
                  of becoming fully themselves while helping them recognise true love and build relationships and marriages 
                  that are meant for their journey.
                </p>

                {/* The Conviction - Highlighted Block */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="py-8 border-y border-brand-gold/20 my-10 relative"
                >
                  <p className="font-serif text-2xl md:text-3xl text-brand-plum italic">
                    "My work is fuelled by one deep conviction: that every woman deserves a love that is 
                    fulfilling and intentional — one built on purpose, not desperation."
                  </p>
                </motion.div>

                <p>
                  Whether you're healing, searching, or simply ready to approach love differently, 
                  I'm here to walk that journey with you.
                </p>

                {/* The Call to Action */}
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="pt-6"
                >
                  <a 
                    href="https://wa.link/3r9khl" 
                    className="inline-flex items-center gap-4 group"
                    target="_blank"
                  >
                    <span className="btn btn-primary text-white px-8 py-4 uppercase text-sm font-bold tracking-widest group-hover:bg-brand-gold transition-colors">
                      Book a session here
                    </span>
                    <div className="p-3 border border-brand-plum group-hover:border-brand-gold transition-colors">
                      <ArrowRight size={20} className="text-brand-plum group-hover:text-brand-gold" />
                    </div>
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;