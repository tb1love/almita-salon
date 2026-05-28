'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Sparkles } from 'lucide-react';
import { SALON_INFO } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-cream-100 via-cream-50 to-brand-50">
      {/* Background pattern */}
      <div className="absolute inset-0 paw-bg opacity-30" />
      
      <div className="container-custom relative z-10 py-16 md:py-24">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={fadeInUp}>
            {/* Badge */}
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-full text-sm font-medium mb-6"
            >
              <Star className="w-4 h-4 fill-brand-500 text-brand-500" />
              <span>Рейтинг {SALON_INFO.rating}★ • {SALON_INFO.totalReviews} оценок</span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal leading-tight mb-6"
            >
              <span className="block">Al&apos;mita —</span>
              <span className="block text-brand-500">ваш салон красоты</span>
              <span className="block text-2xl md:text-3xl mt-2 text-charcoal-light font-sans font-normal">
                на ул. Мясниковой в Калининском районе
              </span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg text-charcoal-light mb-8 max-w-xl leading-relaxed"
            >
              Уютный pet-friendly салон с доступной средой. Профессиональные мастера, тёплая атмосфера и забота о каждом госте — как у себя дома 🐾
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link href="/contacts" className="btn-primary text-lg px-8 py-4">
                <Sparkles className="w-5 h-5" />
                Записаться онлайн
              </Link>
              <Link href="/services" className="btn-secondary text-lg px-8 py-4">
                Все услуги
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 text-sm text-charcoal-light">
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-400" />
                294 м от ЖК «Северная Корона»
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-400" />
                Ежедневно 10:00 - 20:00
              </span>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeInUp} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-brand-200 via-brand-100 to-cream-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-8xl mb-4">💇‍♀️</div>
                  <p className="text-charcoal-light font-serif text-xl">Ваш идеальный образ</p>
                </div>
              </div>
              
              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
                className="absolute top-6 right-6 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <span className="text-sm font-bold">{SALON_INFO.rating}</span>
                </div>
                <p className="text-xs text-charcoal-light mt-1">{SALON_INFO.reviewCount} отзывов</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-6 left-6 glass rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🐾</span>
                  <div>
                    <p className="text-sm font-semibold">Pet-friendly</p>
                    <p className="text-xs text-charcoal-light">Приходите с питомцем</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}