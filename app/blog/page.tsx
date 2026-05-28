import type { Metadata } from 'next';
import { BLOG_POSTS } from '@/lib/constants';
import Breadcrumbs from '@/components/common/Breadcrumbs';

export const metadata: Metadata = {
  title: "Блог салона Al'mita | Советы по уходу",
  description: "Статьи и советы по уходу за волосами и ногтями от специалистов салона Al'mita.",
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: "Блог салона Al'mita",
    description: "Статьи и советы по уходу за волосами и ногтями от специалистов салона Al'mita.",
    url: 'https://almita.ru/blog',
  },
  twitter: {
    title: "Блог салона Al'mita",
    description: "Статьи и советы по уходу за волосами и ногтями от специалистов салона Al'mita.",
  },
};

export default function BlogPage() {
  return (
    <div className="container-custom section-padding">
      <Breadcrumbs items={[{ label: 'Главная', href: '/' }, { label: 'Блог' }]} />
      <h1 className="text-4xl font-serif font-bold mb-4">Блог</h1>
      <p className="text-charcoal-light mb-8">Полезные статьи от мастеров и команды салона.</p>

      <div className="grid gap-4 md:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} className="service-card">
            <p className="text-sm text-brand-600 mb-2">{post.category}</p>
            <h2 className="font-serif text-xl font-semibold">{post.title}</h2>
          </article>
        ))}
      </div>
    </div>
  );
}
