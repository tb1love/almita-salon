'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Phone, MessageCircle } from 'lucide-react';
import { SALON_INFO } from '@/lib/constants';

export default function CTASection() {
  return (
    <section className="section-padding bg-charcoal text-cream-50">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Готовы к новому образу?
          </h2>
          <p className="text-cream-300 mb-8 text-lg">
            Запишитесь онлайн или свяжитесь с нами удобным способом
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contacts" className="btn-primary">
              <Calendar className="w-5 h-5" />
              Онлайн-запись
            </Link>
            <a href={`tel:${SALON_INFO.phoneClean}`} className="btn-gold">
              <Phone className="w-5 h-5" />
              {SALON_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${SALON_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}