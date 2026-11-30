import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

const steps = [
  { n: '01', t: 'Nos contáis vuestra idea.', d: 'Escuchamos lo que tenéis en mente, vuestro estilo y las necesidades de vuestros invitados.' },
  { n: '02', t: 'Diseñamos vuestra experiencia digital.', d: 'Creamos una propuesta visual a medida, cuidando cada detalle de la estética.' },
  { n: '03', t: 'Personalizamos cada detalle.', d: 'Ajustamos contenidos, fotografías, textos y funcionalidades hasta que sea vuestro.' },
  { n: '04', t: 'Publicamos vuestra web.', d: 'Lanzamos la solución y os acompañamos hasta el gran día.' },
];

export default function Process() {
  return (
    <section id="proceso" className="py-24 md:py-32 bg-marble">
      <Container>
        <Reveal>
          <SectionHeading eyebrow="Cómo trabajamos" title="Un proceso cercano y cuidado." />
        </Reveal>
        <div className="mt-16 grid md:grid-cols-4 gap-px bg-line border border-line">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="bg-marble p-8 md:p-10 h-full">
                <p className="font-serif text-5xl text-champagne">{s.n}</p>
                <h3 className="mt-6 font-serif text-2xl text-ink leading-snug">{s.t}</h3>
                <p className="mt-4 text-sm text-ink-soft leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}