'use client';

import { motion } from 'framer-motion';
import { USPs } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Features() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.span variants={fadeInUp} className="text-brand-500 font-medium tracking-widest uppercase text-sm">
            Почему выбирают нас
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-4">
            Всё, что нужно для идеального визита
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-charcoal-light max-w-2xl mx-auto">
            Мы создали салон, в котором каждый гость чувствует себя как дома
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {USPs.slice(0, 8).map((usp, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="service-card text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {usp.icon}
              </div>
              <h3 className="font-serif text-lg font-semibold mb-2">{usp.title}</h3>
              <p className="text-sm text-charcoal-light leading-relaxed">{usp.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}