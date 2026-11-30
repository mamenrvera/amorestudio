import { useRef, useState } from 'react';
import { img, IDS } from '../../lib/images';

export default function AlbumDemo() {
  const [photos, setPhotos] = useState<string[]>([
    img(IDS.dance, 600),
    img(IDS.cake, 600),
    img(IDS.bouquet, 600),
    img(IDS.guest, 600),
  ]);
  const inputRef = useRef<HTMLInputElement>(null);

  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const urls = Array.from(files).map((f) => URL.createObjectURL(f));
    setPhotos((p) => [...urls, ...p]);
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="text-center py-10 border border-line bg-ivory">
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted">Álbum colaborativo</p>
        <h3 className="font-serif text-4xl md:text-5xl text-ink mt-3">Lucía & Adrián</h3>
        <p className="mt-4 text-ink-soft max-w-xl mx-auto">
          Comparte tus fotografías del gran día. Escanea el código QR o sube tus imágenes desde aquí para que formen
          parte del recuerdo común.
        </p>
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-8">
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://ateliernubia.com/album/lucia-adrian&color=2A2420&bgcolor=F7F3EE"
            alt="Código QR"
            className="w-40 h-40 border border-line bg-ivory p-2"
          />
          <div className="text-left">
            <p className="text-sm text-ink-soft">1. Escanea el código con tu móvil.</p>
            <p className="text-sm text-ink-soft mt-1">2. Selecciona tus fotos.</p>
            <p className="text-sm text-ink-soft mt-1">3. Aparecerán en la galería.</p>
            <button
              onClick={() => inputRef.current?.click()}
              className="mt-4 px-6 py-2.5 text-[12px] tracking-[0.18em] uppercase font-medium bg-ink text-ivory rounded-sm hover:bg-ink-soft transition-colors"
            >
              Subir fotografías
            </button>
            <input ref={inputRef} type="file" accept="image/*" multiple hidden onChange={onFiles} />
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div>
        <p className="text-[11px] tracking-[0.3em] uppercase text-muted mb-4">Galería ({photos.length})</p>
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {photos.map((src, i) => (
            <img key={i} src={src} alt="" className="w-full break-inside-avoid object-cover hover:opacity-90 transition-opacity" />
          ))}
        </div>
      </div>
    </div>
  );
}