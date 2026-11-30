import { useEffect, useState } from 'react';
import { img, IDS } from '../../lib/images';

const weddingDate = new Date('2027-06-12T17:00:00');

function Countdown() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, weddingDate.getTime() - now.getTime());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return (
    <div className="flex gap-6 md:gap-10">
      {[
        { v: d, l: 'Días' },
        { v: h, l: 'Horas' },
        { v: m, l: 'Min' },
        { v: s, l: 'Seg' },
      ].map((x) => (
        <div key={x.l} className="text-center">
          <p className="font-serif text-4xl md:text-5xl text-ink">{String(x.v).padStart(2, '0')}</p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">{x.l}</p>
        </div>
      ))}
    </div>
  );
}

export default function WeddingDemo() {
  return (
    <div className="border border-line bg-marble">
      {/* Hero */}
      <div className="relative h-[420px] md:h-[560px] overflow-hidden">
        <img src={img(IDS.couple, 1600)} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-ink/35" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-ivory px-6">
          <p className="text-[11px] tracking-[0.4em] uppercase mb-4">Nos casamos</p>
          <h2 className="font-serif text-5xl md:text-7xl">Lucía & Adrián</h2>
          <p className="mt-4 text-lg tracking-wide">12 de junio de 2027 · Madrid</p>
        </div>
      </div>

      <div className="p-6 md:p-12 space-y-16">
        {/* Countdown */}
        <div className="text-center">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-6">Cuenta atrás</p>
          <Countdown />
        </div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Nuestra historia</p>
            <h3 className="font-serif text-3xl md:text-4xl text-ink">Cómo nos conocimos</h3>
            <p className="mt-4 text-ink-soft leading-relaxed">
              Todo empezó en una tarde de lluvia en una librería pequeña del barrio. Un libro compartido, una
              conversación que no quería terminar y, desde entonces, un camino juntos. Hoy queremos celebrar con
              vosotros el siguiente capítulo.
            </p>
          </div>
          <img src={img(IDS.detail, 900)} alt="" className="w-full h-72 object-cover" />
        </div>

        {/* Gallery */}
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Galería</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[IDS.bouquet, IDS.rings, IDS.flowers, IDS.cake, IDS.dance, IDS.venue, IDS.portrait, IDS.extra1].map((id) => (
              <img key={id} src={img(id, 600)} alt="" className="w-full h-40 md:h-48 object-cover" />
            ))}
          </div>
        </div>

        {/* Locations */}
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { title: 'Ceremonia', place: 'Iglesia de San Andrés', time: '17:00 h', img: IDS.ceremony },
            { title: 'Celebración', place: 'Finca El Olivar', time: '19:30 h', img: IDS.reception },
          ].map((l) => (
            <div key={l.title} className="border border-line bg-ivory">
              <img src={img(l.img, 900)} alt="" className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-[11px] tracking-[0.3em] uppercase text-muted">{l.title}</p>
                <h4 className="font-serif text-2xl text-ink mt-1">{l.place}</h4>
                <p className="text-sm text-ink-soft mt-1">{l.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Program */}
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Programa del día</p>
          <div className="divide-y divide-line border-y border-line">
            {[
              ['17:00', 'Ceremonia'],
              ['18:00', 'Cóctel de bienvenida'],
              ['19:30', 'Banquete'],
              ['22:00', 'Primer baile y fiesta'],
              ['02:00', 'Fin de la celebración'],
            ].map(([t, e]) => (
              <div key={t} className="flex items-center justify-between py-4">
                <span className="font-serif text-xl text-ink">{t}</span>
                <span className="text-sm text-ink-soft">{e}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="bg-ivory border border-line p-8">
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Información importante</p>
          <ul className="space-y-2 text-sm text-ink-soft">
            <li>— Dress code: formal / cocktail.</li>
            <li>— Transporte disponible desde el centro de Madrid.</li>
            <li>— Alojamiento recomendado: Hotel Palace.</li>
            <li>— Confirmad asistencia antes del 1 de mayo.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}