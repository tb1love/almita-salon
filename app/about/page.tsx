import type { Metadata } from 'next';
import { SALON_INFO, USPs } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "О салоне Al'mita | Команда и преимущества",
  description: "Узнайте больше о салоне Al'mita в Калининском районе: атмосфера, сервис, доступная среда и pet-friendly формат.",
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: "О салоне Al'mita",
    description: "Атмосфера, сервис, доступная среда и pet-friendly формат.",
    url: 'https://almita.ru/about',
  },
  twitter: {
    title: "О салоне Al'mita",
    description: "Атмосфера, сервис, доступная среда и pet-friendly формат.",
  },
};

export default function AboutPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'О нас' }]} />
      <h1 className="text-4xl font-serif font-bold mb-4">О нас</h1>
      <p className="text-lg text-charcoal-light max-w-3xl mb-10">
        {SALON_INFO.nameFull} - уютный салон в {SALON_INFO.district.toLowerCase()} Новосибирска. Мы делаем качественные услуги в спокойной и
        дружелюбной атмосфере.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {USPs.map((item) => (
          <article key={item.title} className="service-card">
            <h2 className="font-serif text-xl font-semibold mb-2">
              <span className="mr-2">{item.icon}</span>
              {item.title}
            </h2>
            <p className="text-charcoal-light">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
