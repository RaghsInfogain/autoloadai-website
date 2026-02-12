'use client';

/* ============================================
   ServiceList - Bullet list with blue checkmark
   ============================================ */

interface ServiceListProps {
  title: string;
  items: string[];
  id?: string;
}

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-blue-600" aria-hidden>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export function ServiceList({ title, items, id }: ServiceListProps) {
  return (
    <div id={id}>
      <h4 className="text-xs tracking-wide font-semibold text-slate-900 uppercase mb-3">
        {title}
      </h4>
      <ul className="space-y-2" role="list">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-2 text-slate-600 text-sm leading-relaxed">
            <CheckIcon />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
