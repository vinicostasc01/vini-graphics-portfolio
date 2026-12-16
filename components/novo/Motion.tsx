'use client';

import { useEffect, useRef } from 'react';
import { onPreloaderDone } from './gate';
import s from './novo.module.css';

/**
 * Camada de interação da página inteira. Tudo é ligado por atributos no HTML:
 *   data-magnetic        o elemento puxa em direção ao cursor
 *   data-tilt            inclina em 3D e acende um brilho onde o cursor está
 *   data-speed="0.15"    parallax de rolagem (fração da distância ao centro da tela)
 *   data-grow            painel cresce de 94% a 100% ao entrar na tela
 *   data-count           número sobe de um valor inicial até o final ao aparecer
 *   data-lantern         holofote que segue o cursor (variáveis --lx/--ly)
 * Sem efeito com movimento reduzido; ímã, inclinação e holofote só com mouse.
 */
export default function Motion() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const root = document.documentElement;
    const cleanups: (() => void)[] = [];
    const on = (
      t: Window | Document | HTMLElement,
      ev: string,
      fn: (e: never) => void,
      opts?: AddEventListenerOptions,
    ) => {
      const h = fn as unknown as EventListener;
      t.addEventListener(ev, h, opts);
      cleanups.push(() => t.removeEventListener(ev, h, opts));
    };

    /* ── Contadores ── */
    const counters = [...document.querySelectorAll<HTMLElement>('[data-count]')];
    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          countIO.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.count);
          const from = Number(el.dataset.from ?? 0);
          if (reduce) {
            el.textContent = String(to);
            return;
          }
          const t0 = performance.now();
          const dur = 1600;
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / dur);
            const v = 1 - Math.pow(1 - k, 4);
            el.textContent = String(Math.round(from + (to - from) * v));
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 },
    );

    const start = () => {
      counters.forEach((c) => {
        if (!reduce) c.textContent = c.dataset.from ?? '0';
        countIO.observe(c);
      });
      if (reduce) return;

      /* ── Rolagem: barra de progresso, parallax, painéis, header ── */
      const speeds = [...document.querySelectorAll<HTMLElement>('[data-speed]')];
      const grows = [...document.querySelectorAll<HTMLElement>('[data-grow]')];
      const header = document.querySelector<HTMLElement>('header');
      const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
      const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('header nav a')];
      let lastY = scrollY;
      let scrollQueued = false;

      const onScroll = () => {
        if (scrollQueued) return;
        scrollQueued = true;
        requestAnimationFrame(() => {
          scrollQueued = false;
          const y = scrollY;
          const vh = innerHeight;
          const max = root.scrollHeight - vh;
          if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

          for (const el of speeds) {
            const r = el.getBoundingClientRect();
            if (r.bottom < -200 || r.top > vh + 200) continue;
            const d = r.top + r.height / 2 - vh / 2;
            el.style.translate = `0 ${(-d * Number(el.dataset.speed)).toFixed(1)}px`;
          }
          for (const el of grows) {
            const r = el.getBoundingClientRect();
            const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
            el.style.scale = String(0.94 + 0.06 * p);
          }

          // Header some ao descer e volta ao subir.
          if (header) {
            const down = y > lastY + 4 && y > 400;
            const up = y < lastY - 4;
            if (down) header.dataset.hide = 'true';
            else if (up) header.dataset.hide = 'false';
          }
          lastY = y;

          // Seção atual no menu.
          let current = '';
          for (const sec of sections) {
            const r = sec.getBoundingClientRect();
            if (r.top < vh * 0.4 && r.bottom > vh * 0.4) current = sec.id;
          }
          navLinks.forEach((a) =>
            a.toggleAttribute('data-active', a.getAttribute('href') === `#${current}`),
          );
        });
      };
      on(window, 'scroll', onScroll, { passive: true });
      on(window, 'resize', onScroll);
      onScroll();

      if (!fine) return;

      /* ── Ímã, inclinação e holofote, por delegação (a grade de trabalhos
         troca de itens no filtro, então nada fica preso a um elemento). ── */
      let mag: HTMLElement | null = null;
      let tilt: HTMLElement | null = null;
      const resetMag = () => {
        if (mag) mag.style.translate = '';
        mag = null;
      };
      const resetTilt = () => {
        if (tilt) {
          tilt.style.transform = '';
          tilt.dataset.tilting = 'false';
        }
        tilt = null;
      };
      on(document, 'pointermove', (e: PointerEvent) => {
        const t = e.target as HTMLElement;

        const m = t.closest<HTMLElement>('[data-magnetic]');
        if (m !== mag) resetMag();
        if (m) {
          mag = m;
          const k = Number(m.dataset.magnetic || 0.3);
          const r = m.getBoundingClientRect();
          const x = e.clientX - (r.left + r.width / 2);
          const y = e.clientY - (r.top + r.height / 2);
          m.style.translate = `${(x * k).toFixed(1)}px ${(y * k).toFixed(1)}px`;
        }

        const tl = t.closest<HTMLElement>('[data-tilt]');
        if (tl !== tilt) resetTilt();
        if (tl) {
          tilt = tl;
          const max = Number(tl.dataset.tilt || 6);
          const r = tl.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          tl.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
          tl.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
          tl.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg)`;
          tl.dataset.tilting = 'true';
        }

        const ln = t.closest<HTMLElement>('[data-lantern]');
        if (ln) {
          const r = ln.getBoundingClientRect();
          ln.style.setProperty('--lx', `${(e.clientX - r.left).toFixed(0)}px`);
          ln.style.setProperty('--ly', `${(e.clientY - r.top).toFixed(0)}px`);
        }
      });
      on(root, 'mouseleave', () => {
        resetMag();
        resetTilt();
      });
    };

    const off = onPreloaderDone(start);
    return () => {
      off();
      countIO.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div ref={bar} className={s.progress} aria-hidden="true" />
    </>
  );
}
