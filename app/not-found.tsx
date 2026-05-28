import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container-custom section-padding text-center">
      <p className="text-brand-500 font-semibold mb-2">Ошибка 404</p>
      <h1 className="text-4xl font-serif font-bold mb-4">Страница не найдена</h1>
      <p className="text-charcoal-light max-w-xl mx-auto mb-8">
        Возможно, ссылка устарела или страница была перемещена. Вернитесь на главную или откройте контакты для быстрой записи.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link href="/" className="btn-primary">
          На главную
        </Link>
        <Link href="/contacts" className="btn-secondary">
          Контакты
        </Link>
      </div>
    </div>
  );
}
