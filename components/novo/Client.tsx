'use client';

import { useEffect, useRef, useState } from 'react';
import { PROJECTS, CATEGORY_LABEL, wa, type Category } from '@/lib/data';
import { onPreloaderDone } from './gate';
import s from './novo.module.css';

/**
 * Observa tudo que tem [data-reveal] e marca quando entra na tela. O estado
 * escondido só existe com JS ligado, então sem JS o conteúdo aparece inteiro.
 * Só começa depois que o preloader sai, para a hero entrar à vista.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.setAttribute('data-in', ''));
      return;
    }
    let io: IntersectionObserver | undefined;
    const stop = onPreloaderDone(() => {
      io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '');
            io!.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
      );
      els.forEach((el) => io!.observe(el));
    });
    return () => {
      stop();
      io?.disconnect();
    };
  }, []);
  return null;
}

/** Barra do topo: desce junto com a saída do preloader. */
export function Header() {
  const [on, setOn] = useState(false);
  useEffect(() => onPreloaderDone(() => setOn(true)), []);

  return (
    <header className={s.header} data-on={on}>
      <div className={s.headerInner}>
        <a href="#topo" className={s.headerLogo} aria-label="Vini Graphics, voltar ao topo">
          <img src="/logo-wordmark.svg" alt="" width={143} height={52} />
        </a>
        <nav className={s.nav} aria-label="Seções">
          <a href="#trabalhos">Trabalhos</a>
          <a href="#zyrux">Zyrux</a>
          <a href="#videos">Vídeos</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
          <a href="#duvidas">Dúvidas</a>
        </nav>
        <a
          className={s.headerCta}
          href={wa('Olá Vini! Vim pelo site e quero conversar sobre a minha marca.')}
          target="_blank"
          rel="noopener"
          data-magnetic="0.2"
        >
          Vamos conversar
        </a>
      </div>
    </header>
  );
}

const FILTERS: (Category | 'todos')[] = ['todos', 'identidade', 'social', 'logotipo', 'motion'];

export function WorkGrid() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos');
  const list = filter === 'todos' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className={s.filters} role="group" aria-label="Filtrar trabalhos">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={s.chip}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === 'todos' ? 'Todos' : CATEGORY_LABEL[f]}
            <span className={s.chipCount}>
              {f === 'todos' ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length}
            </span>
          </button>
        ))}
      </div>

      <ul className={s.workGrid}>
        {list.map((p, i) => (
          <li key={p.slug} className={s.workItem} style={{ ['--i' as string]: i % 3 }}>
            <a href={p.href} target="_blank" rel="noopener" className={s.workCard}>
              <span className={s.workMedia} data-tilt="6">
                <img
                  src={p.image}
                  srcSet={`${p.image} 404w, ${p.imageLarge} 808w`}
                  sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 404px"
                  alt={`${p.title}, ${p.client}`}
                  width={808}
                  height={632}
                  loading="lazy"
                  decoding="async"
                />
                <span className={s.workOpen} aria-hidden="true">
                  Ver no Behance <Arrow />
                </span>
              </span>
              <span className={s.workMeta}>
                <span className={s.workTitle}>{p.title}</span>
                <span className={s.workCat}>
                  {CATEGORY_LABEL[p.category]} · {p.client}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className={s.arrow}>
      <path
        d="M4 12 12 4M5.5 4H12v6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Foto da hero com parallax leve: moldura, retrato e logo de fundo andam em
 * velocidades diferentes conforme o cursor. Desligado no toque e com
 * movimento reduzido.
 */
export function HeroVisual() {
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--px', x.toFixed(4));
      el.style.setProperty('--py', y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={wrap} className={s.heroVisual} data-reveal style={{ ['--d' as string]: '0.25s' }}>
      <img src="/logo-wordmark.svg" alt="" aria-hidden="true" className={s.heroWord} />
      <div className={s.heroFrame}>
        <img
          src="/vini-cutout.png"
          alt="Vinícius Santos, designer gráfico da Vini Graphics"
          width={1176}
          height={1138}
          className={s.heroPhoto}
          fetchPriority="high"
        />
        <span className={s.heroTag}>
          <strong>Vinícius Santos</strong>
          <span>Designer gráfico desde 2019</span>
        </span>
      </div>
      <a className={s.heroBadge} href="#trabalhos" data-magnetic="0.3">
        <strong>{PROJECTS.length}</strong>
        <span>casos no Behance</span>
        <Arrow />
      </a>
    </div>
  );
}

export type Reel = {
  code: string;
  title: string;
  who: string;
  date: string;
  views: string;
  /** Selo opcional, por exemplo uma parceria. */
  tag?: string;
};

/**
 * Reels incorporados do Instagram. O iframe só carrega quando o card chega
 * perto da tela; até lá aparece uma capa tipográfica. O cabeçalho do embed
 * (54px) e o rodapé ficam fora do recorte 4:5, então sobra só o vídeo.
 */
export function ReelGrid({ reels }: { reels: Reel[] }) {
  return (
    <ul className={s.reels}>
      {reels.map((r, i) => (
        <ReelCard key={r.code} reel={r} index={i} />
      ))}
    </ul>
  );
}

function ReelCard({ reel, index }: { reel: Reel; index: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const url = `https://www.instagram.com/reel/${reel.code}/`;
  return (
    <li className={s.reel} data-reveal style={{ ['--d' as string]: `${(index % 3) * 0.07}s` }}>
      <div ref={box} className={s.reelMedia} data-ready={ready}>
        <div className={s.reelCover} aria-hidden="true">
          <span className={s.reelIndex}>{String(index + 1).padStart(2, '0')}</span>
          <span className={s.reelCoverTitle}>{reel.title}</span>
          <span className={s.reelPlay}>
            <svg viewBox="0 0 16 16" width="14" height="14">
              <path d="M5 3.5v9l7.5-4.5z" fill="currentColor" />
            </svg>
          </span>
        </div>
        {load && (
          <iframe
            src={`${url}embed/`}
            title={`Reel da X5 Med: ${reel.title}`}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
            allowFullScreen
            onLoad={() => setReady(true)}
          />
        )}
      </div>
      <div className={s.reelMeta}>
        <span className={s.reelPills}>
          <span className={s.reelViews}>{reel.views} visualizações</span>
          {reel.tag && <span className={s.reelTag}>{reel.tag}</span>}
        </span>
        <strong>{reel.title}</strong>
        <span>
          {reel.who} · {reel.date}
        </span>
        <a href={url} target="_blank" rel="noopener" className={s.reelLink}>
          Ver no Instagram <Arrow />
        </a>
      </div>
    </li>
  );
}
