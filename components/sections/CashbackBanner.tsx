'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Percent, Sparkles } from 'lucide-react';

export default function CashbackBanner() {
  return (
    <section className="py-12 px-4">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-r from-brand-500 via-brand-400 to-gold-500 rounded-3xl p-8 md:p-12 overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute top-4 right-8 text-6xl opacity-20">🐾</div>
          <div className="absolute bottom-4 left-8 text-6xl opacity-20">✨</div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Percent className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-white/80 text-sm font-medium uppercase tracking-widest">Акция</p>
                <h3 className="text-3xl md:text-4xl font-serif font-bold text-white">
                  Кешбэк <span className="text-gold-400">5%</span> на все услуги
                </h3>
                <p className="text-white/80 mt-1">Накапливайте и оплачивайте следующие визиты</p>
              </div>
            </div>
            <Link href="/promotions" className="btn-gold whitespace-nowrap px-8">
              <Sparkles className="w-5 h-5" />
              Подробнее
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}