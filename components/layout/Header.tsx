'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Clock, MapPin } from 'lucide-react';
import { NAV_LINKS, SALON_INFO } from '@/lib/constants';
import Logo from '@/components/common/Logo';
import PetBadge from '@/components/common/PetBadge';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-transparent'}`}>
      {/* Top bar */}
      <div className="hidden md:block bg-charcoal text-cream-50 py-2 px-4">
        <div className="container-custom flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-400" />
              {SALON_INFO.address}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-400" />
              {SALON_INFO.workingHours.days}: {SALON_INFO.workingHours.time}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <PetBadge />
            <a href={`tel:${SALON_INFO.phoneClean}`} className="flex items-center gap-2 hover:text-brand-300 transition-colors">
              <Phone className="w-4 h-4" />
              {SALON_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="container-custom flex items-center justify-between py-4 px-4 sm:px-6">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-charcoal font-medium hover:text-brand-500 transition-colors relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-400 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Link href="/contacts" className="btn-secondary text-sm">
            Записаться
          </Link>
          <Link href="/contacts" className="btn-primary text-sm">
            Онлайн-запись
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden p-2 text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Открыть меню"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-cream-200 overflow-hidden"
          >
            <div className="container-custom px-4 py-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-charcoal font-medium hover:text-brand-500"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 border-t border-cream-200 space-y-3">
                <Link href="/contacts" className="btn-primary w-full" onClick={() => setIsOpen(false)}>
                  Онлайн-запись
                </Link>
                <a href={`tel:${SALON_INFO.phoneClean}`} className="btn-secondary w-full">
                  <Phone className="w-4 h-4" />
                  Позвонить
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}