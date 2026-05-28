import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Цены на услуги | Салон Al'mita",
  description: 'Ориентировочный прайс на услуги салона красоты Al\'mita: стрижки, окрашивание, маникюр и другие процедуры.',
  alternates: {
    canonical: '/pricing',
  },
  openGraph: {
    title: "Цены на услуги Al'mita",
    description: 'Ориентировочный прайс на услуги салона красоты Al\'mita.',
    url: 'https://almita.ru/pricing',
  },
  twitter: {
    title: "Цены на услуги Al'mita",
    description: 'Ориентировочный прайс на услуги салона красоты Al\'mita.',
  },
};

function minPrice(value: string): string {
  const digits = value.replace(/[^\d-]/g, '');
  if (!digits) return value;
  if (digits.includes('-')) return digits.split('-')[0];
  return digits;
}

export default function PricingPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Цены' }]} />
      <h1 className="text-4xl font-serif font-bold mb-3">Цены</h1>
      <p className="text-charcoal-light mb-8">Актуальные ориентировочные цены. Точную стоимость уточняйте у администратора.</p>

      <div className="grid gap-8 md:grid-cols-2">
        {Object.values(SERVICES).map((group) => (
          <section key={group.title} className="service-card">
            <h2 className="text-2xl font-serif font-semibold mb-4">{group.title}</h2>
            <ul className="space-y-3">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-center justify-between border-b border-cream-200 pb-2">
                  <span>{item.name}</span>
                  <span className="font-semibold text-brand-600">от {minPrice(item.price)} ₽</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-8">
        <Link href="/contacts" className="btn-primary">
          Записаться на услугу
        </Link>
      </div>
    </div>
  );
}
