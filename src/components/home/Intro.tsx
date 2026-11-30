import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { img, IDS } from '../../lib/images';

export default function Intro() {
  return (
    <section className="py-24 md:py-32 bg-marble">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Nuestro enfoque"
                title="Todo lo que necesitáis para vuestra boda, en un solo lugar."
              />
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={0.15}>
              <p className="text-lg md:text-xl leading-relaxed text-ink-soft">
                Diseñamos y desarrollamos herramientas digitales pensadas para acompañaros en cada momento de vuestra
                boda: desde la invitación que anuncia el gran día hasta el álbum que lo guarda para siempre. Cada
                solución se construye a medida, con una estética editorial y una experiencia impecable en cualquier
                dispositivo.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 border-t border-line pt-8">
                {[
                  { n: '06', l: 'Soluciones' },
                  { n: '100%', l: 'A medida' },
                  { n: '∞', l: 'Recuerdos' },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-serif text-4xl text-ink">{s.n}</p>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-muted mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.3}>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[IDS.bouquet, IDS.table, IDS.rings, IDS.reception].map((id, i) => (
              <div key={id} className={`overflow-hidden ${i === 1 ? 'md:mt-8' : ''}`}>
                <img src={img(id, 700)} alt="" className="w-full h-72 md:h-96 object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}