'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, TrendingUp } from 'lucide-react';
import { SERVICES } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';
import { formatPrice } from '@/lib/utils';

export default function PopularServices() {
  const popular = [
    ...SERVICES.hairdressing.items.filter(s => s.popular).slice(0, 3),
    ...SERVICES.nails.items.filter(s => s.popular).slice(0, 1),
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.span variants={fadeInUp} className="text-brand-500 font-medium tracking-widest uppercase text-sm flex items-center justify-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Популярные услуги
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-4">
            Что выбирают наши клиенты
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {popular.map((service, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="service-card group relative overflow-hidden"
            >
              <div className="absolute top-3 right-3 px-2 py-1 bg-brand-100 text-brand-700 text-xs font-semibold rounded-full">
                Хит
              </div>
              <h3 className="font-serif text-lg font-semibold mb-2 pr-12">{service.name}</h3>
              {service.duration && (
                <div className="flex items-center gap-1 text-xs text-charcoal-light mb-4">
                  <Clock className="w-3 h-3" />
                  {service.duration}
                </div>
              )}
              <div className="flex items-end justify-between mt-4 pt-4 border-t border-cream-200">
                <div>
                  <span className="text-xs text-charcoal-light">от</span>
                  <p className="text-2xl font-bold text-brand-600">{formatPrice(service.price)}</p>
                </div>
                <Link href="/contacts" className="text-sm font-medium text-brand-500 hover:text-brand-700 transition-colors">
                  Записаться →
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center">
          <Link href="/services" className="btn-primary">
            Смотреть все услуги
          </Link>
        </motion.div>
      </div>
    </section>
  );
}