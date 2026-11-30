import { useState } from 'react';
import { img, IDS } from '../../lib/images';

const faqs = [
  { q: '¿Habrá transporte?', a: 'Sí, autobuses desde el centro de Madrid a las 16:00 y regreso a las 03:00.' },
  { q: '¿Puedo llevar acompañante?', a: 'Indicadlo en la invitación RSVP antes del 1 de mayo.' },
  { q: '¿Hay parking?', a: 'Sí, parking gratuito en la finca.' },
  { q: '¿Qué tiempo hará?', a: 'Junio en Madrid suele ser cálido. Recomendamos ropa ligera y un abrigo fino para la noche.' },
];

export default function GuideDemo() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Header */}
      <div className="text-center py-8 border-b border-line">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted">Guía de la boda</p>
        <h3 className="font-serif text-4xl text-ink mt-2">Lucía & Adrián</h3>
        <p className="text-ink-soft mt-2">12 de junio de 2027 · Madrid</p>
      </div>

      {/* Program */}
      <section>
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Programa</p>
        <div className="divide-y divide-line border-y border-line">
          {[
            ['16:30', 'Llegada de invitados'],
            ['17:00', 'Ceremonia'],
            ['18:00', 'Cóctel'],
            ['19:30', 'Banquete'],
            ['22:00', 'Primer baile y fiesta'],
            ['02:00', 'Fin de la celebración'],
          ].map(([t, e]) => (
            <div key={t} className="flex items-center justify-between py-3">
              <span className="font-serif text-xl text-ink">{t}</span>
              <span className="text-sm text-ink-soft">{e}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Locations */}
      <section className="grid md:grid-cols-2 gap-4">
        {[
          { t: 'Ceremonia', p: 'Iglesia de San Andrés', a: 'Calle Mayor 12, Madrid', img: IDS.ceremony },
          { t: 'Celebración', p: 'Finca El Olivar', a: 'Carretera M-501 km 14', img: IDS.reception },
        ].map((l) => (
          <div key={l.t} className="border border-line bg-ivory">
            <img src={img(l.img, 700)} alt="" className="w-full h-40 object-cover" />
            <div className="p-5">
              <p className="text-[11px] tracking-[0.3em] uppercase text-muted">{l.t}</p>
              <h4 className="font-serif text-xl text-ink mt-1">{l.p}</h4>
              <p className="text-sm text-ink-soft mt-1">{l.a}</p>
              <a href="#" className="text-[12px] tracking-[0.18em] uppercase text-champagne-deep mt-3 inline-block">Ver en mapa →</a>
            </div>
          </div>
        ))}
      </section>

      {/* Transport & accommodation */}
      <section className="grid md:grid-cols-2 gap-6">
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Transporte</p>
          <p className="text-sm text-ink-soft leading-relaxed">
            Autobús desde Plaza de España a las 16:00 h. Regreso a las 03:00 h. Parking gratuito en la finca.
          </p>
        </div>
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Alojamiento</p>
          <p className="text-sm text-ink-soft leading-relaxed">
            Hotel Palace (código LUCIAADRIAN para 10% de descuento). Hostal La Paz a 5 min a pie.
          </p>
        </div>
      </section>

      {/* Dress code */}
      <section className="border border-line bg-ivory p-6">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-2">Dress code</p>
        <p className="font-serif text-2xl text-ink">Formal / Cocktail</p>
        <p className="text-sm text-ink-soft mt-2">Colores sugeridos: tonos tierra, champagne y verde salvia. Evitar blanco.</p>
      </section>

      {/* FAQ */}
      <section>
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Preguntas frecuentes</p>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <div key={i}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left py-4 flex items-center justify-between">
                <span className="font-serif text-lg text-ink">{f.q}</span>
                <span className="text-muted">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p className="pb-4 text-sm text-ink-soft leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="text-center py-6 border-t border-line">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-2">Contacto</p>
        <p className="text-sm text-ink-soft">Lucía · +34 600 111 222 · lucia@ejemplo.com</p>
      </section>
    </div>
  );
}