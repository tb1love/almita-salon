'use client';

import { motion } from 'framer-motion';
import { MapPin, Navigation, Bus, Car } from 'lucide-react';
import { SALON_INFO } from '@/lib/constants';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export default function MapSection() {
  const mapCoords = `${SALON_INFO.coords.lng},${SALON_INFO.coords.lat}`;
  const stops = [
    { name: 'ЖК Северная Корона', distance: '294 м', time: '4 мин пешком' },
    { name: 'Спортивный комплекс', distance: '450 м', time: '6 мин пешком' },
    { name: 'Улица Виталия Цымановского', distance: '520 м', time: '7 мин пешком' },
    { name: 'Улица Гребенщикова', distance: '600 м', time: '8 мин пешком' },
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
          <motion.span variants={fadeInUp} className="text-brand-500 font-medium tracking-widest uppercase text-sm">
            Как нас найти
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif font-bold mt-2 mb-4">
            Удобное расположение в Калининском районе
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          {/* Map */}
          <motion.div variants={fadeInUp} className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
            <iframe
              src={`https://yandex.ru/map-widget/v1/?ll=${mapCoords}&z=16&pt=${mapCoords},pm2rdm`}
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              title="Карта салона Al'mita"
              loading="lazy"
            />
          </motion.div>

          {/* Info */}
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-100 flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6 text-brand-600" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-1">Адрес</h3>
                <p className="text-charcoal-light">{SALON_INFO.address}</p>
                <p className="text-sm text-brand-500 font-medium">{SALON_INFO.district}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                <Bus className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">Остановки рядом</h3>
                <ul className="space-y-2">
                  {stops.map((stop, idx) => (
                    <li key={idx} className="flex items-center justify-between text-sm">
                      <span>{stop.name}</span>
                      <span className="text-charcoal-light">{stop.distance} ({stop.time})</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                <Car className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-1">Парковка</h3>
                <p className="text-charcoal-light">Бесплатная парковка рядом с салоном</p>
              </div>
            </div>

            {/* Load indicator */}
            <div className="bg-cream-50 rounded-2xl p-5 border border-cream-300">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Navigation className="w-4 h-4 text-brand-500" />
                Загруженность салона
              </h4>
              <div className="space-y-2">
                {[
                  { time: '10:00-12:00', level: 'low', label: 'Оптимально' },
                  { time: '12:00-16:00', level: 'medium', label: 'Умеренно' },
                  { time: '16:00-18:00', level: 'high', label: 'Пик' },
                  { time: '18:00-20:00', level: 'medium', label: 'Умеренно' },
                ].map((slot) => (
                  <div key={slot.time} className="flex items-center gap-3">
                    <span className="text-sm w-20">{slot.time}</span>
                    <div className="flex-1 bg-cream-300 rounded-full h-2">
                      <div
                        className={`h-full rounded-full ${
                          slot.level === 'low' ? 'bg-green-400 w-1/3' :
                          slot.level === 'medium' ? 'bg-yellow-400 w-2/3' :
                          'bg-red-400 w-full'
                        }`}
                      />
                    </div>
                    <span className={`text-xs font-medium ${
                      slot.level === 'low' ? 'text-green-600' :
                      slot.level === 'medium' ? 'text-yellow-600' :
                      'text-red-600'
                    }`}>{slot.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-charcoal-light mt-3">💡 Совет: записывайтесь на 10:00-12:00 для комфортного визита</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}