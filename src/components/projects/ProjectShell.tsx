import { Link } from 'react-router-dom';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import type { Project } from '../../data/projects';

export default function ProjectShell({ project, demo }: { project: Project; demo: React.ReactNode }) {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[520px] overflow-hidden bg-ink">
        <img src={project.heroImage} alt={project.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/20" />
        <Container className="relative z-10 h-full flex flex-col justify-end pb-16">
          <Reveal>
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne mb-3">Proyecto {project.number}</p>
            <h1 className="font-serif text-ivory text-5xl md:text-7xl leading-[0.98] max-w-3xl">{project.tagline}</h1>
            <p className="mt-5 text-ivory/80 max-w-2xl text-lg">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#demo" className="inline-flex items-center px-7 py-3 text-[13px] tracking-[0.18em] uppercase font-medium bg-ivory text-ink rounded-sm hover:bg-cream transition-colors">Ver demostración</a>
              <Link to="/#contacto" className="inline-flex items-center px-7 py-3 text-[13px] tracking-[0.18em] uppercase font-medium border border-ivory text-ivory rounded-sm hover:bg-ivory hover:text-ink transition-colors">Solicitar información</Link>
            </div>
            </Reveal>
          </Container>
      </section>

      {/* Intro */}
      <section className="py-20 bg-marble">
        <Container>
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <Reveal>
                <SectionHeading title={project.name} subtitle={project.longDescription} />
              </Reveal>
            </div>
            <div className="md:col-span-7">
              <Reveal delay={0.15}>
                <div className="grid sm:grid-cols-2 gap-8">
                  <div>
                    <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Características</p>
                    <ul className="space-y-2 text-sm text-ink-soft">
                      {project.features.map((f) => <li key={f} className="flex gap-2"><span className="text-champagne">—</span>{f}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-3">Beneficios</p>
                    <ul className="space-y-2 text-sm text-ink-soft">
                      {project.benefits.map((b) => <li key={b} className="flex gap-2"><span className="text-champagne">—</span>{b}</li>)}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Demo */}
      <section id="demo" className="py-20 bg-ivory">
        <Container>
          <Reveal>
            <div className="mb-10 flex items-end justify-between">
              <SectionHeading eyebrow="Demostración" title="Explorad el producto." subtitle="Interacción de demostración. Las funcionalidades completas se desarrollarán en la siguiente fase." />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {demo}
          </Reveal>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-ivory">
        <Container className="text-center">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl">¿Os encaja esta solución?</h2>
            <p className="mt-4 text-ivory/70 max-w-xl mx-auto">Solicitad información y os prepararemos una propuesta a medida.</p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link to="/#contacto" className="inline-flex items-center px-7 py-3 text-[13px] tracking-[0.18em] uppercase font-medium bg-ivory text-ink rounded-sm hover:bg-cream transition-colors">Solicitar presupuesto</Link>
              <Link to="/" className="inline-flex items-center px-7 py-3 text-[13px] tracking-[0.18em] uppercase font-medium border border-ivory text-ivory rounded-sm hover:bg-ivory hover:text-ink transition-colors">Volver al portafolio</Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}