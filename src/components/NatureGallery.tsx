import { motion } from 'framer-motion';
import { ImagePlus, PawPrint } from 'lucide-react';
import { gallery } from '../data/gallery';
import { EASE, Reveal } from './ui/Reveal';
import { GeometricFox } from './fx/LineArt';

/** Asymmetric editorial layout: the first image is large. */
const spans = ['md:col-span-2 md:row-span-2', '', '', 'col-span-2 md:col-span-3'];

export default function NatureGallery() {
  return (
    <div className="mt-24 md:mt-36">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-20">
        <Reveal>
          <h3 className="mb-6 font-sans text-base font-semibold tracking-normal text-fg">Nature &amp; animals</h3>
          <PawPrint size={26} aria-hidden="true" className="mb-5 text-accent" />
          <p className="t-lead text-fg/85">
            Beyond screens and systems, I find inspiration in the natural world. Observing animals, nature, and the little
            details around us reminds me that there is always more to explore.
          </p>
          <GeometricFox className="mt-12 h-44 w-44 opacity-90" />
        </Reveal>

        <ul className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-3" aria-label="Nature photography">
          {gallery.map((item, i) => (
            <motion.li
              key={(item.src ?? 'empty') + i}
              className={`group relative overflow-hidden rounded-xl border border-wine/30 bg-black/40 ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              } ${spans[i] ?? ''}`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.06 }}
            >
              {item.src ? (
                <figure className="h-full">
                  <img
                    src={`${import.meta.env.BASE_URL}${item.src}`}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  {item.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-10 font-mono text-xs text-fg/85">
                      {item.caption}
                    </figcaption>
                  )}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                </figure>
              ) : (
                // Empty frame until a real photograph is added in src/data/gallery.ts
                <div className="flex h-full flex-col items-center justify-center gap-2 border border-dashed border-wine/40 text-muted">
                  <ImagePlus size={22} strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em]">{item.caption ?? 'Photograph'}</span>
                </div>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}
