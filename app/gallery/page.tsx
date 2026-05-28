import type { Metadata } from 'next';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Галерея работ | Салон Al'mita",
  description: "Фото работ и интерьера салона красоты Al'mita в Новосибирске.",
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: "Галерея работ Al'mita",
    description: "Фото работ и интерьера салона красоты Al'mita.",
    url: 'https://almita.ru/gallery',
  },
  twitter: {
    title: "Галерея работ Al'mita",
    description: "Фото работ и интерьера салона красоты Al'mita.",
  },
};

export default function GalleryPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Галерея' }]} />
      <h1 className="text-4xl font-serif font-bold mb-4">Галерея</h1>
      <p className="text-charcoal-light mb-8">Скоро здесь появятся фото работ и интерьера салона.</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="aspect-square rounded-2xl bg-gradient-to-br from-brand-100 to-cream-200 flex items-center justify-center text-charcoal-light"
          >
            Фото {idx + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
