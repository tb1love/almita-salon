import Link from 'next/link';
import { MapPin, Phone, Clock, Camera, MessageCircle } from 'lucide-react';
import { SALON_INFO, NAV_LINKS } from '@/lib/constants';
import Logo from '@/components/common/Logo';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream-100 pt-16 pb-8">
      <div className="container-custom px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <Logo light />
            <p className="mt-4 text-cream-400 text-sm leading-relaxed">
              Уютный салон красоты в Калининском районе Новосибирска. Профессиональные мастера, доступная среда и pet-friendly атмосфера.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full bg-charcoal-light flex items-center justify-center hover:bg-brand-400 transition-colors">
                <Camera className="w-5 h-5" />
              </a>
              <a href={`https://wa.me/${SALON_INFO.whatsapp}`} aria-label="WhatsApp" className="w-10 h-10 rounded-full bg-charcoal-light flex items-center justify-center hover:bg-green-600 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-brand-300">Навигация</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream-400 hover:text-brand-300 transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-brand-300">Услуги</h4>
            <ul className="space-y-2 text-sm text-cream-400">
              <li>Стрижки женские и мужские</li>
              <li>Окрашивание и тонирование</li>
              <li>Кератиновое выпрямление</li>
              <li>Маникюр и педикюр</li>
              <li>Укладки и причёски</li>
              <li>Лечение волос</li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-serif text-lg mb-4 text-brand-300">Контакты</h4>
            <ul className="space-y-3 text-sm text-cream-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-400 shrink-0 mt-0.5" />
                <span>{SALON_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-400" />
                <a href={`tel:${SALON_INFO.phoneClean}`} className="hover:text-brand-300 transition-colors">
                  {SALON_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-brand-400" />
                <span>{SALON_INFO.workingHours.days}: {SALON_INFO.workingHours.time}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-charcoal-light pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream-400">
          <p>© 2026 Салон красоты Al&apos;mita. Все права защищены.</p>
          <div className="flex items-center gap-4">
            <span>🐾 Pet-friendly салон</span>
            <span>♿ Доступная среда</span>
          </div>
        </div>
      </div>
    </footer>
  );
}