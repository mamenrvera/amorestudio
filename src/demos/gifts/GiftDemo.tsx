import { useState } from 'react';
import { img, IDS } from '../../lib/images';

type Gift = { id: string; name: string; price: number; img: string };

const gifts: Gift[] = [
  { id: '1', name: 'Juego de sábanas de lino', price: 180, img: IDS.detail },
  { id: '2', name: 'Cafetera espresso', price: 260, img: IDS.flowers },
  { id: '3', name: 'Vajilla de cerámica', price: 320, img: IDS.cake },
  { id: '4', name: 'Set de copas', price: 140, img: IDS.table },
];

const experiences = [
  { name: 'Cena romántica en Kyoto', price: 200 },
  { name: 'Excursión en barco privado', price: 350 },
  { name: 'Spa para dos', price: 150 },
];

export default function GiftDemo() {
  const [contributed, setContributed] = useState(1850);
  const goal = 5000;
  const pct = Math.min(100, Math.round((contributed / goal) * 100));

  const contribute = (amount: number) => setContributed((c) => c + amount);

  return (
    <div className="space-y-12">
      {/* Presentation */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <img src={img(IDS.gift, 900)} alt="" className="w-full h-72 md:h-96 object-cover" />
        <div>
          <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Lista de bodas</p>
          <h3 className="font-serif text-4xl text-ink">Lucía & Adrián</h3>
          <p className="mt-4 text-ink-soft leading-relaxed">
            El mejor regalo es compartir el viaje. Si queréis contribuir a nuestra luna de miel o a nuestra nueva casa,
            aquí tenéis algunas ideas. Gracias por acompañarnos.
          </p>
        </div>
      </div>

      {/* Honeymoon fund */}
      <section className="border border-line bg-ivory p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted">Fondo luna de miel</p>
            <h4 className="font-serif text-3xl text-ink mt-1">Japón 2027</h4>
            <p className="text-sm text-ink-soft mt-2">Objetivo: {goal.toLocaleString('es-ES')} €</p>
          </div>
          <div className="flex-1 max-w-md">
            <div className="h-2 bg-cream overflow-hidden rounded-sm">
              <div className="h-full bg-champagne transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
            <p className="text-xs text-muted mt-2">{contributed.toLocaleString('es-ES')} € recaudados · {pct}%</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {[50, 100, 200].map((a) => (
            <button key={a} onClick={() => contribute(a)} className="px-5 py-2 text-[12px] tracking-[0.18em] uppercase border border-ink text-ink rounded-sm hover:bg-ink hover:text-ivory transition-colors">
              Aportar {a} €
            </button>
          ))}
        </div>
      </section>

      {/* Experiences */}
      <section>
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Experiencias</p>
        <div className="grid md:grid-cols-3 gap-4">
          {experiences.map((e) => (
            <div key={e.name} className="border border-line bg-ivory p-6 flex flex-col">
              <h4 className="font-serif text-xl text-ink">{e.name}</h4>
              <p className="text-sm text-muted mt-1">{e.price} €</p>
              <button onClick={() => contribute(e.price)} className="mt-4 text-[12px] tracking-[0.18em] uppercase text-champagne-deep hover:text-ink transition-colors text-left">
                Regalar →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Gift list */}
      <section>
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Lista de regalos</p>
        <div className="grid md:grid-cols-2 gap-4">
          {gifts.map((g) => (
            <div key={g.id} className="border border-line bg-ivory flex gap-4 p-4">
              <img src={img(g.img, 300)} alt="" className="w-24 h-24 object-cover" />
              <div className="flex-1">
                <h4 className="font-serif text-lg text-ink">{g.name}</h4>
                <p className="text-sm text-muted mt-1">{g.price} €</p>
                <button className="mt-2 text-[12px] tracking-[0.18em] uppercase text-champagne-deep hover:text-ink transition-colors">
                  Regalar →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}