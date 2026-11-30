import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { img, IDS } from '../../lib/images';

export default function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-ivory">
      <Container>
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <Reveal>
              <div className="overflow-hidden">
                <img src={img(IDS.about, 1200)} alt="Equipo" className="w-full h-[520px] object-cover" />
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-6">
            <Reveal delay={0.15}>
              <SectionHeading
                eyebrow="Sobre nosotros"
                title="Un estudio que entiende que cada boda es única."
              />
              <p className="mt-6 text-ink-soft leading-relaxed">
                Somos un estudio especializado en diseño y desarrollo de soluciones digitales para bodas. Creemos que la
                tecnología debe ser útil, hermosa y discreta: acompañar sin protagonismo, facilitar sin complicar.
              </p>
              <p className="mt-4 text-ink-soft leading-relaxed">
                Trabajamos con parejas que buscan algo más que una plantilla: una experiencia digital pensada para sus
                invitados, con atención al detalle, cercanía y un diseño personalizado que refleje su historia.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6">
                {[
                  { t: 'Creatividad', d: 'Propuestas únicas para cada pareja.' },
                  { t: 'Cercanía', d: 'Acompañamiento en todo el proceso.' },
                  { t: 'Detalle', d: 'Cuidado en cada elemento visual.' },
                  { t: 'Tecnología útil', d: 'Funcionalidades que aportan valor.' },
                ].map((v) => (
                  <div key={v.t} className="border-t border-line pt-4">
                    <p className="font-serif text-xl text-ink">{v.t}</p>
                    <p className="text-sm text-muted mt-1">{v.d}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}