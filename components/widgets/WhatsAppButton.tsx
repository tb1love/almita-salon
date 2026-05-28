'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SALON_INFO } from '@/lib/constants';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={`https://wa.me/${SALON_INFO.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-green-600 transition-colors"
      aria-label="Написать в WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-white" />
      <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full animate-ping" />
      <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full" />
    </motion.a>
  );
}