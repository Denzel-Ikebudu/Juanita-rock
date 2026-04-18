"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Funmi Jacobs",
      text: "Mrs. Juanita, I truly don’t have enough words to express how much of a blessing you have been to my life. Through The Fully Her Network, you have shaped me in ways I never imagined—spiritually, emotionally, and even in my relationships. Your wisdom, guidance, and genuine love have helped me grow into a better, stronger version of myself. You don’t just lead; you nurture, you uplift, and you transform lives. I am a living testimony of the impact of your heart and vision.",
      tag: "Fully Her Network"
    },
    {
      name: "Daniella",
      text: "My sessions with you are always comforting, you're always open minded, you don't make me feel immature or dumb with the questions I have. Just sound, constructive advice. I've applied the counsels in the aspects of knowing what to look for in a guy, making sure I find purpose, preparing myself for life ahead aswell.",
      tag: "Fuly Her Network"
    },
    {
      name: "Abosede",
      text: "Mrs. Juanita she's a remarkable woman whose quiet nature speaks volumes. She leads with love, grace, strength, and wisdom, showing that true leadership doesn’t always need to be loud to be impactful. Her calm presence inspires confidence in me and around her, and her ability to guide us with patience and understanding is truly admirable. Beyond her leadership, she is a deeply loving soul who genuinely cares about people.",
      tag: "Fully Her Network"
    },
    {
      name: "Ebimo Agure",
      text: "I met Juanita. We'd have chats about goals, life in general and salvation stories and different God-encounters. I became addicted to such conversations. The Fully Her Network is a great place to be, from love moments we share, the pain moments and the truths we hear. It is literally a safe space for any woman seeking to experience a subtle transformation and to birth great exploits.",
      tag: "Fully Her Network"
    }
  ];

  return (
    <section className="py-24 bg-brand-surface/30">
      <div className="w-full px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs"
          >
            Kind Words
          </motion.span>
          <h2 className="font-serif text-4xl md:text-6xl text-brand-plum mt-4">
            Living <span className="italic text-brand-gold">Testimonies</span>
          </h2>
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="break-inside-avoid bg-white p-8 border border-brand-plum/5 shadow-sm hover:shadow-xl transition-shadow duration-500 relative group"
            >
              {/* Quote Icon Decoration */}
              <Quote className="text-brand-gold/10 absolute top-4 right-4 group-hover:text-brand-gold/20 transition-colors" size={40} />
              
              <p className="font-sans text-brand-plum/80 leading-relaxed mb-6 italic">
                "{item.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-brand-plum/5 pt-6">
                <div className="w-10 h-10 bg-brand-plum flex items-center justify-center text-white font-serif text-xl">
                  {item.name[0]}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-brand-plum leading-none">{item.name}</h4>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-bold">{item.tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;