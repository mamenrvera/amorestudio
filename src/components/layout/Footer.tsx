import Container from './Container';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory/80 pt-20 pb-10">
      <Container>
        <div className="grid md:grid-cols-4 gap-12 pb-12 border-b border-ivory/10">
          <div className="md:col-span-1">
            <p className="font-serif text-2xl text-ivory">Amore Studio</p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/60">
              Estudio especializado en diseño y desarrollo de experiencias digitales para bodas.
            </p>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-4">Navegación</p>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-ivory">Inicio</Link></li>
              <li><a href="/#soluciones" className="hover:text-ivory">Soluciones</a></li>
              <li><a href="/#proceso" className="hover:text-ivory">Cómo trabajamos</a></li>
              <li><a href="/#sobre" className="hover:text-ivory">Sobre nosotros</a></li>
              <li><a href="/#contacto" className="hover:text-ivory">Contacto</a></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-4">Servicios</p>
            <ul className="space-y-2 text-sm">
              <li>Wedding Website</li>
              <li>Invitaciones y RSVP</li>
              <li>Organizador de mesas</li>
              <li>Álbum colaborativo</li>
              <li>Guía de boda</li>
              <li>Lista de regalos</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-4">Contacto</p>
            <ul className="space-y-2 text-sm">
              <li>mamenromerovera@gmail.com</li>
              <li>+34 644 850 179</li>
              <li>Madrid, España</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between gap-4 text-xs text-ivory/40">
          <p>© {new Date().getFullYear()} Amore Studio. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-ivory/70">Aviso legal</a>
            <a href="#" className="hover:text-ivory/70">Política de privacidad</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}