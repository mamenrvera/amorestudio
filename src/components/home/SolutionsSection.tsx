
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { projects } from '../../data/projects';
import { img, IDS } from '../../lib/images';

const extraImages = [IDS.ceremony, IDS.detail, IDS.flowers, IDS.cake, IDS.dance, IDS.portrait];

export default function SolutionsSection() {
  return (
    <section id="soluciones" className="py-24 md:py-32 bg-ivory">
      <Container>
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <SectionHeading
              eyebrow="Nuestras soluciones"
              title="Diferentes formas de acompañaros, un mismo cuidado."
              subtitle="Cada proyecto nace de una necesidad real de las parejas. Podemos implementar cualquier idea que tengáis y adaptarla a la temática de vuestra boda. Explorad las demos y descubrid cómo podemos ayudaros."
            />
            <p className="text-sm text-muted max-w-xs">Desplazad para descubrir cada solución.</p>
          </div>
        </Reveal>
      </Container>

      <div className="space-y-24 md:space-y-32">
        {projects.map((p, i) => {
          const imgId = extraImages[i % extraImages.length];
          const reverse = i % 2 === 1;
          if (i === 2) {
            // full banner
            return (
              <Reveal key={p.slug}>
                <div className="relative h-[70vh] min-h-[480px] overflow-hidden">
                  <img src={img(imgId, 2000)} alt={p.name} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-ink/55" />
                  <Container className="relative z-10 h-full flex items-center">
                    <div className="max-w-2xl text-ivory">
                      <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-4">Proyecto {p.number}</p>
                      <h3 className="font-serif text-5xl md:text-6xl leading-[1.02]">{p.tagline}</h3>
                      <p className="mt-5 text-ivory/85 leading-relaxed">{p.description}</p>
                      <div className="mt-8">
                        <Button to={p.route} variant="light">Ver demostración</Button>
                      </div>
                    </div>
                  </Container>
                </div>
              </Reveal>
            );
          }
          return (
            <Container key={p.slug}>
              <Reveal>
                <div className={`grid md:grid-cols-12 gap-8 md:gap-12 items-center ${reverse ? 'md:[direction:rtl]' : ''}`}>
                  <div className={`md:col-span-7 ${reverse ? 'md:[direction:ltr]' : ''}`}>
                    <div className="overflow-hidden bg-cream">
                      <img
                        src={img(imgId, 1400)}
                        alt={p.name}
                        className="w-full h-[420px] md:h-[560px] object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className={`md:col-span-5 ${reverse ? 'md:[direction:ltr]' : ''}`}>
                    <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Proyecto {p.number}</p>
                    <h3 className="font-serif text-4xl md:text-5xl leading-[1.05] text-ink">{p.tagline}</h3>
                    <p className="mt-5 text-ink-soft leading-relaxed">{p.description}</p>
                    <ul className="mt-6 space-y-2 text-sm text-ink-soft">
                      {p.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex gap-2"><span className="text-champagne">—</span>{f}</li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <Button to={p.route} variant="outline">Ver demostración</Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </Container>
          );
        })}
      </div>
    </section>
  );
}