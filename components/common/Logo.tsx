import Link from 'next/link';

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="relative">
        <span className="text-3xl group-hover:animate-paw-print">🐾</span>
      </div>
      <div>
        <h1 className={`font-serif text-2xl font-bold tracking-tight ${light ? 'text-cream-50' : 'text-charcoal'}`}>
          Al&apos;mita
        </h1>
        <p className={`text-xs ${light ? 'text-cream-400' : 'text-charcoal-light'} tracking-widest uppercase`}>
          Beauty Salon
        </p>
      </div>
    </Link>
  );
}