import Link from 'next/link';

export default function Breadcrumb({ items = [] }) {
  return (
    <div className="bg-ink-4 border-b border-ink-6">
      <div className="container py-2.5">
        <ol className="flex items-center flex-wrap gap-1.5 text-[12px] text-dark/35 font-sans">
          <li>
            <Link href="/" className="text-gold/70 hover:text-gold transition-colors">Главная</Link>
          </li>
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span className="text-dark/25">›</span>
              {i === items.length - 1
                ? <span className="text-dark/40">{item.label}</span>
                : <Link href={item.href} className="text-gold/70 hover:text-gold transition-colors">{item.label}</Link>
              }
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
