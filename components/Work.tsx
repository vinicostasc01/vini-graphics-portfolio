'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Reveal from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import Arrow from './ui/Arrow';
import { PROJECTS, CATEGORY_LABEL, LINKS, type Category } from '@/lib/data';
import s from './Sections.module.css';

type Filter = 'all' | Category;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Tudo' },
  { id: 'identidade', label: 'Identidade' },
  { id: 'social', label: 'Social media' },
  { id: 'logotipo', label: 'Logotipo' },
  { id: 'motion', label: 'Motion & VFX' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Work() {
  const [filter, setFilter] = useState<Filter>('all');
  const reduced = useReducedMotion();

  const shown = useMemo(
    () => (filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="trabalhos">
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h-sec">
            Marcas que passaram <em>por aqui</em>
          </h2>
          <p className={s.intro}>
            Cada capa abre o projeto completo no Behance, com as peças e as aplicações.
            Tudo é trabalho de cliente real, nada aqui é mockup de exemplo.
          </p>
        </Reveal>

        <div className={s.filters} role="group" aria-label="Filtrar trabalhos">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={s.filter}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ul className={s.workGrid}>
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduced}
                className={s.workItem}
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <a className={s.workLink} href={p.href} target="_blank" rel="noopener">
                  <span className={s.workMedia}>
                    <Image
                      src={p.imageLarge}
                      alt={`${p.title}, ${p.client}`}
                      fill
                      sizes="(max-width: 860px) 100vw, 58vw"
                    />
                  </span>
                  <span className={s.workCaption}>
                    <span className={s.workTitle}>{p.title}</span>
                    <span className={s.workMeta}>
                      {p.client}, {CATEGORY_LABEL[p.category].toLowerCase()}
                    </span>
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className={s.more}>
          <Magnetic>
            <a className="btn btn-ghost" href={LINKS.behance} target="_blank" rel="noopener">
              Perfil completo no Behance <Arrow />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
