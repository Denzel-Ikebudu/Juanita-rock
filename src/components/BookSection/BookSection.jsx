"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, CheckCircle2, Star, BookOpen } from 'lucide-react';

const BookSection = () => {
  const highlights = [
    "You're tired of settling for love that leaves you empty",
    "You want to understand yourself before your next relationship",
    "You're ready to do the real work and grow",
    "Building a purpose-driven marriage"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden" id='book'>
      <div className="w-full px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Visual: The 3D-Style Book Mockup */}
          <motion.div 
            initial={{ opacity: 0, x: -50, rotateY: -20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex justify-center perspective-1000"
          >
            <div className="relative group">
              
              <div className="absolute inset-0 bg-brand-gold/20 blur-[100px] rounded-full scale-150 -z-10" />

              {/*BOOK CONTAINER */}
              <div className="relative shadow-[25px_25px_50px_-12px_rgba(75,22,44,0.2)] transition-transform duration-500 group-hover:scale-[1.02] flex">
                
                {/* 3. THE SPINE */}
                <div className="w-3 md:w-4 bg-brand-plum brightness-75 shrink-0" />

                {/* 4. THE COVER*/}
                <div className="relative bg-brand-plum w-[280px] h-[420px] md:w-[350px] md:h-[520px] overflow-hidden">
                  <img 
                    src="/book-cover1.jpg" 
                    alt="30 Days relationship journal" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* 5. FLOATING BADGE */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-5 -right-5 bg-brand-gold text-white w-20 h-20 rounded-full flex items-center justify-center text-center shadow-xl p-2 z-40"
                >
                  <span className="text-[9px] font-bold uppercase leading-tight">New<br/>Release</span>
                </motion.div>
              </div>

            </div>
          </motion.div>

          {/* Content: Details & Purchase */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-gold font-bold uppercase tracking-widest text-xs">Essential Reading</span>
              <h2 className="font-serif text-4xl md:text-6xl text-brand-plum mt-4 mb-6 leading-tight">
                Stop searching out of <br />
                <span className="italic">desperation.</span>
              </h2> 
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                <em className='text-black'>30 Days relationship journal (Find Yourself & Own Your Love Story)</em> <br />
                You can't love someone well without knowing yourself first and that's exactly what this journal is here for. <br/><br/>
                The 30 Days Relationship Journal is your safe space to do the inner work, understand your patterns, and finally 
                get clear on the kind of love you deserve. <br /><br />
                Whether you're healing, starting over, or just figuring yourself out, this was made for you.


              </p>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-4 mb-10">
                {highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-brand-plum/80">
                    <CheckCircle2 size={18} className="text-brand-gold shrink-0" />
                    <span className="text-sm font-semibold">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <a href="https://selar.com/08qv55jdet" target='_blank'>
                  <button className="btn btn-primary px-8 py-4 rounded-0 flex items-center gap-3 uppercase tracking-widest text-sm font-bold shadow-xl">
                    <ShoppingBag size={18} />
                    Purchase Now
                  </button>
                </a>
                <button className="flex items-center gap-2 px-8 py-4 border border-brand-plum/20 hover:bg-brand-plum/5 transition-all uppercase tracking-widest text-sm font-bold text-brand-plum">
                  <BookOpen size={18} />
                  Free Sample
                </button>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookSection;