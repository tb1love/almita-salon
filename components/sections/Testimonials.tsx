'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { REVIEWS, SALON_INFO } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function Testimonials() {
  return (
    <section className="section-padding bg-cream-100">
      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-14"
        >
          <motion.span variants={fadeInUp} className="text-brand-500 font-medium tracking-widest uppercase text-sm">
            Отзывы клиентов
          </motion.span>
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mt-4 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-gold-500 text-gold-500" />
              ))}
            </div>
            <span className="text-2xl font-bold">{SALON_INFO.rating}</span>
            <span className="text-charcoal-light">из 5</span>
          </motion.div>
          <motion.p variants={fadeInUp} className="text-charcoal-light">
            На основе {SALON_INFO.totalReviews} оценок и {SALON_INFO.reviewCount} отзывов на Яндекс.Картах
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {REVIEWS.slice(0, 6).map((review) => (
            <motion.article
              key={review.id}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-6 shadow-soft border border-cream-200"
            >
              <Quote className="w-8 h-8 text-brand-200 mb-4" />
              <p className="text-charcoal-light leading-relaxed mb-6">{review.text}</p>
              <div className="flex items-center justify-between pt-4 border-t border-cream-200">
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-xs text-charcoal-light">{review.date}</p>
                </div>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'fill-gold-500 text-gold-500' : 'text-cream-300'}`}
                    />
                  ))}
                </div>
              </div>
              {review.service && (
                <span className="inline-block mt-3 px-3 py-1 bg-brand-50 text-brand-700 text-xs rounded-full">
                  {review.service}
                </span>
              )}
            </motion.article>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-10">
          <a
            href="https://yandex.ru/maps/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Все отзывы на Яндекс.Картах
          </a>
        </motion.div>
      </div>
    </section>
  );
}