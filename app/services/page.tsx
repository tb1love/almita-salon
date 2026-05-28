import type { Metadata } from 'next';
import { SERVICES } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Услуги салона Al'mita | Калининский район Новосибирска",
  description: "Парикмахерские услуги, окрашивание, кератин, маникюр и педикюр в салоне Al'mita на ул. Мясниковой.",
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: "Услуги салона Al'mita",
    description: "Парикмахерские услуги, окрашивание, кератин, маникюр и педикюр в салоне Al'mita.",
    url: 'https://almita.ru/services',
  },
  twitter: {
    title: "Услуги салона Al'mita",
    description: "Парикмахерские услуги, окрашивание, кератин, маникюр и педикюр в салоне Al'mita.",
  },
};

export default function ServicesPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Услуги' }]} />
      <h1 className="text-4xl font-serif font-bold mb-8">Услуги</h1>

      <div className="grid gap-8 md:grid-cols-2">
        {Object.values(SERVICES).map((group) => (
          <section key={group.title} className="service-card">
            <h2 className="text-2xl font-serif font-semibold mb-4">
              <span className="mr-2">{group.icon}</span>
              {group.title}
            </h2>
            <ul className="space-y-2 text-charcoal-light">
              {group.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3">
                  <span>{item.name}</span>
                  <span className="font-medium text-charcoal">{item.price}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
