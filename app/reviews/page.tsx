import type { Metadata } from 'next';
import { REVIEWS, SALON_INFO } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Отзывы клиентов | Салон Al'mita",
  description: "Отзывы гостей о салоне Al'mita, средний рейтинг и впечатления от услуг мастеров.",
  alternates: {
    canonical: '/reviews',
  },
  openGraph: {
    title: "Отзывы клиентов Al'mita",
    description: "Отзывы гостей о салоне Al'mita, средний рейтинг и впечатления от услуг мастеров.",
    url: 'https://almita.ru/reviews',
  },
  twitter: {
    title: "Отзывы клиентов Al'mita",
    description: "Отзывы гостей о салоне Al'mita, средний рейтинг и впечатления от услуг мастеров.",
  },
};

export default function ReviewsPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Отзывы' }]} />
      <h1 className="text-4xl font-serif font-bold mb-3">Отзывы</h1>
      <p className="text-charcoal-light mb-8">
        Средний рейтинг {SALON_INFO.rating} из 5 на основе {SALON_INFO.totalReviews} оценок.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {REVIEWS.map((review) => (
          <article key={review.id} className="service-card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">{review.name}</h2>
              <span className="text-sm text-charcoal-light">{review.date}</span>
            </div>
            <p className="text-charcoal-light mb-3">{review.text}</p>
            <span className="text-sm text-brand-600 font-medium">{review.service}</span>
          </article>
        ))}
      </div>
    </div>
  );
}
