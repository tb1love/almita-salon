'use client';

import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { SALON_INFO } from '@/lib/constants';

export default function CallButton() {
  return (
    <motion.a
      href={`tel:${SALON_INFO.phoneClean}`}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 2.2, type: 'spring' }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-brand-500 rounded-full flex items-center justify-center shadow-2xl hover:bg-brand-600 transition-colors lg:hidden"
      aria-label="Позвонить"
    >
      <Phone className="w-7 h-7 text-white" />
    </motion.a>
  );
}