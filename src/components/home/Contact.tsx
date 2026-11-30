import { useState } from 'react';
import Container from '../layout/Container';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

const solutions = [
  'Wedding Website',
  'Invitaciones digitales y RSVP',
  'Organizador de mesas',
  'Álbum colaborativo',
  'Agenda y guía de boda',
  'Lista de bodas y regalos',
  'Varias / No lo tengo claro',
];

type Form = {
  name: string;
  email: string;
  date: string;
  solution: string;
  budget: string;
  message: string;
};

const empty: Form = { name: '', email: '', date: '', solution: '', budget: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Form>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const e: Partial<Form> = {};
    if (!form.name.trim()) e.name = 'Indicad vuestro nombre.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Email no válido.';
    if (!form.solution) e.solution = 'Seleccionad una solución.';
    if (form.message.trim().length < 10) e.message = 'Contadnos un poco más.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('send_failed');
      setSent(true);
      setForm(empty);
    } catch {
      setSubmitError('No se pudo enviar el mensaje. Inténtadlo de nuevo o escribid a mamenromerovera@gmail.com.');
    } finally {
      setLoading(false);
    }
  };

  const field = (key: keyof Form, label: string, type = 'text', required = false) => (
    <label className="block">
      <span className="text-[11px] tracking-[0.2em] uppercase text-muted">{label}{required && ' *'}</span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="mt-2 w-full bg-transparent border-b border-line py-3 text-ink focus:outline-none focus:border-ink transition-colors"
      />
      {errors[key] && <span className="text-xs text-red-700 mt-1 block">{errors[key]}</span>}
    </label>
  );

  return (
    <section id="contacto" className="py-24 md:py-32 bg-marble">
      <Container>
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Contacto"
                title="Contadnos vuestra idea."
                subtitle="Estaremos encantados de diseñar la experiencia digital de vuestra boda. Respondemos en menos de 48 horas."
              />
              <div className="mt-8 space-y-2 text-sm text-ink-soft">
                <p>mamenromerovera@gmail.com</p>
                <p>+34 644 850 179</p>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={0.15}>
              {sent ? (
                <div className="border border-line p-10 bg-ivory">
                  <p className="font-serif text-3xl text-ink">Gracias.</p>
                  <p className="mt-3 text-ink-soft">Hemos recibido vuestra solicitud. Os responderemos muy pronto.</p>
                  <button onClick={() => setSent(false)} className="mt-6 text-[12px] tracking-[0.2em] uppercase text-champagne-deep">Enviar otra</button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-6" noValidate>
                  <div className="grid md:grid-cols-2 gap-6">
                    {field('name', 'Nombre', 'text', true)}
                    {field('email', 'Email', 'email', true)}
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    {field('date', 'Fecha aproximada de la boda', 'date')}
                    <label className="block">
                      <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Solución que interesa *</span>
                      <select
                        value={form.solution}
                        onChange={(e) => setForm({ ...form, solution: e.target.value })}
                        className="mt-2 w-full bg-transparent border-b border-line py-3 text-ink focus:outline-none focus:border-ink"
                      >
                        <option value="">Seleccionad una opción</option>
                        {solutions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.solution && <span className="text-xs text-red-700 mt-1 block">{errors.solution}</span>}
                    </label>
                  </div>
                  {field('budget', 'Presupuesto aproximado (opcional)', 'text')}
                  <label className="block">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Mensaje *</span>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      className="mt-2 w-full bg-transparent border-b border-line py-3 text-ink focus:outline-none focus:border-ink resize-none"
                    />
                    {errors.message && <span className="text-xs text-red-700 mt-1 block">{errors.message}</span>}
                  </label>
                  {submitError && <p className="text-sm text-red-700">{submitError}</p>}
                  <Button type="submit" variant="primary" className={loading ? 'opacity-60 pointer-events-none' : ''}>
                    {loading ? 'Enviando...' : 'Quiero mi proyecto'}
                  </Button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}