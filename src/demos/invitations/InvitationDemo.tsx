import { useState } from 'react';

type RSVP = {
  attending: 'yes' | 'no' | '';
  guests: number;
  diet: string;
  allergies: string;
  message: string;
  name: string;
};

export default function InvitationDemo() {
  const [rsvp, setRsvp] = useState<RSVP>({ attending: '', guests: 1, diet: '', allergies: '', message: '', name: '' });
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Invitation card */}
      <div className="bg-ivory border border-line p-10 md:p-14 text-center flex flex-col items-center justify-center min-h-[600px]">
        <p className="text-[11px] tracking-[0.4em] uppercase text-muted">Os invitamos a celebrar</p>
        <h2 className="font-serif text-6xl md:text-7xl mt-6 text-ink">Lucía & Adrián</h2>
        <div className="w-16 h-px bg-champagne my-8" />
        <p className="text-ink-soft">Sábado, 12 de junio de 2027</p>
        <p className="text-ink-soft">17:00 h · Iglesia de San Andrés</p>
        <p className="text-ink-soft mt-4">Cena y celebración en Finca El Olivar</p>
        <p className="mt-10 text-sm text-muted italic max-w-xs">
          "Vuestra presencia es el mejor regalo que podemos recibir."
        </p>
      </div>

      {/* RSVP */}
      <div className="bg-marble border border-line p-8 md:p-10">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-2">Confirmación de asistencia</p>
        <h3 className="font-serif text-3xl text-ink mb-6">RSVP</h3>

        {submitted ? (
          <div className="py-10">
            <p className="font-serif text-2xl text-ink">¡Gracias, {rsvp.name || 'invitado'}!</p>
            <p className="mt-3 text-ink-soft">Hemos registrado vuestra respuesta.</p>
            <button onClick={() => setSubmitted(false)} className="mt-6 text-[12px] tracking-[0.2em] uppercase text-champagne-deep">Editar respuesta</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <label className="block">
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Nombre completo *</span>
              <input required value={rsvp.name} onChange={(e) => setRsvp({ ...rsvp, name: e.target.value })} className="mt-2 w-full bg-transparent border-b border-line py-2 text-ink focus:outline-none focus:border-ink" />
            </label>

            <div>
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted">¿Asistiréis? *</span>
              <div className="mt-2 flex gap-3">
                {[
                  { v: 'yes', l: 'Sí, asistiré' },
                  { v: 'no', l: 'No podré' },
                ].map((o) => (
                  <button
                    type="button"
                    key={o.v}
                    onClick={() => setRsvp({ ...rsvp, attending: o.v as 'yes' | 'no' })}
                    className={`flex-1 py-2.5 text-sm border rounded-sm transition-colors ${rsvp.attending === o.v ? 'bg-ink text-ivory border-ink' : 'border-line text-ink-soft hover:border-ink'}`}
                  >
                    {o.l}
                  </button>
                ))}
              </div>
            </div>

            {rsvp.attending === 'yes' && (
              <>
                <label className="block">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Número de acompañantes</span>
                  <input type="number" min={0} max={6} value={rsvp.guests} onChange={(e) => setRsvp({ ...rsvp, guests: Number(e.target.value) })} className="mt-2 w-full bg-transparent border-b border-line py-2 text-ink focus:outline-none focus:border-ink" />
                </label>
                <label className="block">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Preferencias alimentarias</span>
                  <select value={rsvp.diet} onChange={(e) => setRsvp({ ...rsvp, diet: e.target.value })} className="mt-2 w-full bg-transparent border-b border-line py-2 text-ink focus:outline-none focus:border-ink">
                    <option value="">Sin preferencia</option>
                    <option>Vegetariano</option>
                    <option>Vegano</option>
                    <option>Sin gluten</option>
                    <option>Sin lactosa</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Alergias o intolerancias</span>
                  <input value={rsvp.allergies} onChange={(e) => setRsvp({ ...rsvp, allergies: e.target.value })} placeholder="Especificad si las hay" className="mt-2 w-full bg-transparent border-b border-line py-2 text-ink focus:outline-none focus:border-ink" />
                </label>
              </>
            )}

            <label className="block">
              <span className="text-[11px] tracking-[0.2em] uppercase text-muted">Mensaje para los novios</span>
              <textarea value={rsvp.message} onChange={(e) => setRsvp({ ...rsvp, message: e.target.value })} rows={3} className="mt-2 w-full bg-transparent border-b border-line py-2 text-ink focus:outline-none focus:border-ink resize-none" />
            </label>

            <button type="submit" className="w-full py-3 text-[13px] tracking-[0.18em] uppercase font-medium bg-ink text-ivory rounded-sm hover:bg-ink-soft transition-colors">
              Confirmar asistencia
            </button>
          </form>
        )}
      </div>
    </div>
  );
}