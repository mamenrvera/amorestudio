import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { img, IDS } from '../../lib/images';
import Reveal from '../ui/Reveal';

export default function Hero() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-ink">
      <motion.img
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        src={img(IDS.hero, 2000)}
        alt="Boda editorial"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

      <div className="relative z-10 min-h-[100svh] flex items-end">
        <div className="w-full max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 pb-20 md:pb-28">
          <Reveal>
            <p className="text-[11px] tracking-[0.4em] uppercase text-champagne mb-6">Estudio de soluciones digitales para bodas</p>
          </Reveal>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-ivory text-5xl md:text-7xl lg:text-[92px] leading-[0.95] max-w-4xl"
          >
            El comienzo de vuestra historia merece algo extraordinario.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-ivory/85 text-lg leading-relaxed"
          >
            Diseñamos experiencias digitales que hacen que organizar vuestra boda sea más fácil, especial e inolvidable.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Button href="#soluciones" variant="light">Descubrir nuestras soluciones</Button>
            <Button href="#contacto" variant="outline" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-ink">Solicitar presupuesto</Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ivory/60 text-[10px] tracking-[0.3em] uppercase"
      >
        Scroll
      </motion.div>
    </div>
  );
}