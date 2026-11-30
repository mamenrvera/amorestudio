export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}) {
  const a = align === 'center' ? 'text-center mx-auto' : '';
  return (
    <div className={`max-w-3xl ${a}`}>
      {eyebrow && (
        <p className={`mb-4 text-[11px] tracking-[0.32em] uppercase ${light ? 'text-champagne' : 'text-muted'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] ${light ? 'text-ivory' : 'text-ink'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-base md:text-lg leading-relaxed ${light ? 'text-ivory/80' : 'text-ink-soft'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}