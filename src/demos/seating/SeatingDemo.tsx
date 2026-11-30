import { useMemo, useState } from 'react';

type Guest = { id: string; name: string; status: 'confirmed' | 'pending' };
type Table = { id: string; name: string; capacity: number };

const initialGuests: Guest[] = [
  { id: 'g1', name: 'María García', status: 'confirmed' },
  { id: 'g2', name: 'Carlos Ruiz', status: 'confirmed' },
  { id: 'g3', name: 'Lucía Fernández', status: 'pending' },
  { id: 'g4', name: 'Javier Mora', status: 'confirmed' },
  { id: 'g5', name: 'Ana Belén Soto', status: 'confirmed' },
  { id: 'g6', name: 'Diego Herrera', status: 'pending' },
  { id: 'g7', name: 'Sofía Navarro', status: 'confirmed' },
  { id: 'g8', name: 'Pablo Iglesias', status: 'confirmed' },
  { id: 'g9', name: 'Elena Castro', status: 'pending' },
  { id: 'g10', name: 'Tomás León', status: 'confirmed' },
  { id: 'g11', name: 'Carmen Díaz', status: 'confirmed' },
  { id: 'g12', name: 'Raúl Prieto', status: 'pending' },
];

const initialTables: Table[] = [
  { id: 't1', name: 'Mesa 1', capacity: 8 },
  { id: 't2', name: 'Mesa 2', capacity: 8 },
  { id: 't3', name: 'Mesa 3', capacity: 6 },
  { id: 't4', name: 'Mesa 4', capacity: 6 },
];

export default function SeatingDemo() {
  const [guests] = useState<Guest[]>(initialGuests);
  const [tables] = useState<Table[]>(initialTables);
  const [assignment, setAssignment] = useState<Record<string, string>>({
    g1: 't1', g2: 't1', g3: 't1', g4: 't1',
    g5: 't2', g6: 't2', g7: 't2',
    g8: 't3', g9: 't3',
    // g10,g11,g12 unassigned
  });
  const [search, setSearch] = useState('');

  const assign = (guestId: string, tableId: string) => {
    setAssignment((prev) => {
      const next = { ...prev };
      if (tableId === '') delete next[guestId];
      else next[guestId] = tableId;
      return next;
    });
  };

  const filtered = useMemo(
    () => guests.filter((g) => g.name.toLowerCase().includes(search.toLowerCase())),
    [guests, search]
  );

  const confirmed = guests.filter((g) => g.status === 'confirmed').length;
  const pending = guests.filter((g) => g.status === 'pending').length;
  const assigned = Object.keys(assignment).length;

  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Invitados', v: guests.length },
          { l: 'Confirmados', v: confirmed },
          { l: 'Pendientes', v: pending },
          { l: 'Asignados', v: assigned },
        ].map((s) => (
          <div key={s.l} className="border border-line bg-ivory p-4">
            <p className="font-serif text-3xl text-ink">{s.v}</p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted mt-1">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-12 gap-6">
        {/* Guest panel */}
        <div className="md:col-span-5 border border-line bg-ivory p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[11px] tracking-[0.3em] uppercase text-muted">Invitados</p>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar..."
              className="bg-transparent border-b border-line text-sm py-1 px-2 w-40 focus:outline-none"
            />
          </div>
          <div className="space-y-2 max-h-[420px] overflow-auto pr-1">
            {filtered.map((g) => (
              <div key={g.id} className="flex items-center justify-between gap-2 py-2 border-b border-line/60">
                <div className="min-w-0">
                  <p className="text-sm text-ink truncate">{g.name}</p>
                  <p className={`text-[10px] tracking-wide ${g.status === 'confirmed' ? 'text-sage-deep' : 'text-muted'}`}>
                    {g.status === 'confirmed' ? 'Confirmado' : 'Pendiente'}
                  </p>
                </div>
                <select
                  value={assignment[g.id] || ''}
                  onChange={(e) => assign(g.id, e.target.value)}
                  className="text-xs bg-transparent border border-line py-1 px-2 rounded-sm focus:outline-none"
                >
                  <option value="">Sin mesa</option>
                  {tables.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Tables */}
        <div className="md:col-span-7 grid sm:grid-cols-2 gap-4">
          {tables.map((t) => {
            const guestsAt = guests.filter((g) => assignment[g.id] === t.id);
            const over = guestsAt.length > t.capacity;
            return (
              <div key={t.id} className={`border ${over ? 'border-red-400' : 'border-line'} bg-ivory p-5`}>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-serif text-xl text-ink">{t.name}</h4>
                  <span className={`text-xs ${over ? 'text-red-700' : 'text-muted'}`}>
                    {guestsAt.length}/{t.capacity}
                  </span>
                </div>
                <div className="space-y-1 min-h-[60px]">
                  {guestsAt.length === 0 && <p className="text-xs text-muted italic">Sin invitados</p>}
                  {guestsAt.map((g) => (
                    <div key={g.id} className="flex items-center justify-between text-xs py-1">
                      <span className="text-ink-soft truncate">{g.name}</span>
                      <button onClick={() => assign(g.id, '')} className="text-muted hover:text-ink ml-2">×</button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}