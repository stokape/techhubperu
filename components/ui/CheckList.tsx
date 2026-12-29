type Props = {
  items: readonly string[];
  className?: string;
  /** Sobre fondo navy: texto claro y check celeste. */
  invert?: boolean;
  /** Prefijo data-el; cada ítem queda como `${dataEl}.${i}`. */
  dataEl?: string;
};

export function CheckList({ items, className = "", invert = false, dataEl }: Props) {
  return (
    <ul className={className}>
      {items.map((item, i) => (
        <li key={item} data-el={dataEl && `${dataEl}.${i}`} className="flex items-start gap-3">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 h-[18px] w-[18px] flex-none ${invert ? "text-accent-2" : "text-brand"}`}>
            <path d="M4 12l5 5L20 6" />
          </svg>
          <span className={`text-[.94rem] leading-relaxed ${invert ? "text-white/86" : "text-ink-muted"}`}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
