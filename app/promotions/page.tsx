import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Акции и спецпредложения | Салон Al'mita",
  description: "Актуальные акции салона Al'mita: бонусы, кешбэк и выгодные предложения на услуги.",
  alternates: {
    canonical: '/promotions',
  },
  openGraph: {
    title: "Акции и спецпредложения Al'mita",
    description: "Актуальные акции салона Al'mita: бонусы, кешбэк и выгодные предложения на услуги.",
    url: 'https://almita.ru/promotions',
  },
  twitter: {
    title: "Акции и спецпредложения Al'mita",
    description: "Актуальные акции салона Al'mita: бонусы, кешбэк и выгодные предложения на услуги.",
  },
};

export default function PromotionsPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Акции' }]} />
      <h1 className="text-4xl font-serif font-bold mb-4">Акции</h1>

      <article className="service-card max-w-3xl">
        <p className="text-sm uppercase tracking-widest text-brand-500 font-semibold mb-2">Спецпредложение</p>
        <h2 className="text-2xl font-serif font-bold mb-3">Кешбэк 5% на все услуги</h2>
        <p className="text-charcoal-light mb-6">Накапливайте бонусы и оплачивайте ими следующие визиты в салон.</p>
        <Link href="/contacts" className="btn-primary">
          Записаться и получить кешбэк
        </Link>
      </article>
    </div>
  );
}
