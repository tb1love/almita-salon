import type { Metadata } from 'next';
import { SALON_INFO } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Контакты салона Al'mita | Адрес и запись",
  description: "Контакты салона Al'mita: адрес на ул. Мясниковой, телефон, WhatsApp и режим работы.",
  alternates: {
    canonical: '/contacts',
  },
  openGraph: {
    title: "Контакты салона Al'mita",
    description: "Адрес, телефон, WhatsApp и режим работы салона Al'mita.",
    url: 'https://almita.ru/contacts',
  },
  twitter: {
    title: "Контакты салона Al'mita",
    description: "Адрес, телефон, WhatsApp и режим работы салона Al'mita.",
  },
};

export default function ContactsPage() {
  const yandexMapsUrl = `https://yandex.ru/maps/?ll=${SALON_INFO.coords.lng}%2C${SALON_INFO.coords.lat}&z=16&pt=${SALON_INFO.coords.lng},${SALON_INFO.coords.lat},pm2rdm`;

  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Контакты' }]} />
      <h1 className="text-4xl font-serif font-bold mb-4">Контакты</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="service-card">
          <h2 className="font-serif text-2xl font-semibold mb-3">Адрес</h2>
          <p className="text-charcoal-light">{SALON_INFO.address}</p>
          <p className="text-charcoal-light mt-2">{SALON_INFO.workingHours.days}: {SALON_INFO.workingHours.time}</p>
        </section>

        <section className="service-card">
          <h2 className="font-serif text-2xl font-semibold mb-3">Связаться с нами</h2>
          <div className="space-y-3">
            <a href={`tel:${SALON_INFO.phoneClean}`} className="btn-secondary w-full">
              Позвонить: {SALON_INFO.phone}
            </a>
            <a href={`https://wa.me/${SALON_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
              Написать в WhatsApp
            </a>
            <a href={yandexMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary w-full">
              Открыть в Яндекс.Картах
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
