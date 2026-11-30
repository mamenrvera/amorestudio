import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'outline' | 'ghost' | 'light';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: {
  children: React.ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  type?: 'button' | 'submit';
}) {
  const base =
    'inline-flex items-center justify-center gap-2 px-7 py-3 text-[13px] tracking-[0.18em] uppercase font-medium transition-all duration-300 rounded-sm';
  const styles: Record<Variant, string> = {
    primary: 'bg-ink text-ivory hover:bg-ink-soft',
    outline: 'border border-ink text-ink hover:bg-ink hover:text-ivory',
    ghost: 'text-ink hover:text-champagne-deep',
    light: 'bg-ivory text-ink hover:bg-cream',
  };
  const cls = `${base} ${styles[variant]} ${className}`;

  const inner = (
    <motion.span whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-flex items-center gap-2">
      {children}
    </motion.span>
  );

  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls}>{inner}</a>;
  return <button type={type} onClick={onClick} className={cls}>{inner}</button>;
}