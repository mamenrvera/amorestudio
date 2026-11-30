import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';
import Container from './Container';

const nav = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Soluciones', href: '/#soluciones' },
  { label: 'Cómo trabajamos', href: '/#proceso' },
  { label: 'Sobre nosotros', href: '/#sobre' },
  { label: 'Contacto', href: '/#contacto' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location.pathname]);

  const handleNav = (href: string) => {
    setOpen(false);
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-marble/85 backdrop-blur-md border-b border-line' : 'bg-transparent'}`}>
      <Container className="flex items-center justify-between h-20">
        <Link to="/" className="flex leading-none">
          <span className="font-serif text-2xl tracking-wide text-ink">Amore Studio</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <button
              key={n.label}
              onClick={() => handleNav(n.href)}
              className="text-[12px] tracking-[0.18em] uppercase text-ink-soft hover:text-ink transition-colors"
            >
              {n.label}
            </button>
          ))}
        </nav>

        <button className="md:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Menú">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-marble border-t border-line">
          <Container className="py-6 flex flex-col gap-4">
            {nav.map((n) => (
              <button
                key={n.label}
                onClick={() => handleNav(n.href)}
                className="text-left text-[13px] tracking-[0.18em] uppercase text-ink-soft hover:text-ink"
              >
                {n.label}
              </button>
            ))}
            <Button to="/#contacto" variant="primary" className="w-full">Solicitar presupuesto</Button>
          </Container>
        </div>
      )}
    </header>
  );
}

