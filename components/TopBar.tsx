'use client';

import { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { wa } from '@/lib/data';
import styles from './TopBar.module.css';

/* Mesma ordem das seções na página — o indicador de seção ativa só faz
   sentido se o menu andar junto com a rolagem. */
const NAV = [
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#processo', label: 'Processo' },
  { href: '#planos', label: 'Planos' },
  { href: '#duvidas', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
];

const CTA = wa('Olá Vini! Vim pelo site e quero falar sobre um projeto.');

export default function TopBar() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const reduced = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    mass: 0.4,
  });

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40));

  /* Scrollspy: a seção que estiver ocupando a faixa central da tela manda no
     indicador. Rootmargin recortando topo e base evita que duas seções
     disputem o estado enquanto a rolagem passa entre elas. */
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Menu aberto trava a página e responde ao Esc. */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const spot = hover ?? active;

  return (
    <>
      <div className={styles.dock}>
        <header className={`${styles.bar} ${solid ? styles.solid : ''}`}>
          <a href="#top" className={styles.brand} aria-label="Vini Graphics — início">
            {/* Paths exatas do arquivo oficial dele (public/logo-v.svg), inline
                para o mark poder herdar a cor no hover. */}
            <svg viewBox="0 0 49 50" className={styles.mark} aria-hidden="true">
              <path
                fill="currentColor"
                d="M48.5905 38.2399C48.5687 38.5622 48.5513 38.8453 48.4577 39.148C48.3858 39.381 48.2225 39.7817 47.8087 40.1977L39.3746 48.7864C38.865 49.3069 38.1682 49.5987 37.4386 49.5987H16.7442C15.3047 49.5987 14.0961 48.61 13.7608 47.2729V41.4781C13.7608 39.7229 12.3366 38.2987 10.5814 38.2987H2.02092C0.897239 38.2987 -0.0195622 37.3754 0.0174583 36.2517V36.2321C0.0849662 35.6137 0.363706 35.0322 0.814485 34.5902L9.40324 26.156C11.1214 24.4727 14.0177 25.6878 14.0177 28.092V31.7592C14.0177 33.8715 15.7294 35.5832 17.8417 35.5832H30.7532C32.8655 35.5832 34.5772 33.8715 34.5772 31.7592V3.10531C34.5772 2.63711 34.6773 2.07745 34.8603 1.5069C35.3045 0.614054 36.2235 0.00212669 37.2884 0.00212669H45.8793C46.9442 0.00212669 47.8654 0.614054 48.3074 1.5069C48.4903 2.07745 48.5905 2.63711 48.5905 3.10531H48.5927V37.4603C48.6036 37.652 48.6101 37.9198 48.5905 38.2399Z"
              />
              <path
                fill="currentColor"
                d="M4.6145 27.0228L13.2054 18.5886C13.7259 18.0791 14.0177 17.38 14.0177 16.6527V2.71338C14.0177 1.21514 12.8026 0 11.3043 0H2.71338C1.21514 0 0 1.21514 0 2.71338V25.0846C0 27.4888 2.89631 28.7061 4.61232 27.0206H4.6145V27.0228Z"
              />
            </svg>
            <span className={styles.wordmark}>Vini Graphics</span>
          </a>

          <nav
            className={styles.links}
            aria-label="Navegação principal"
            onMouseLeave={() => setHover(null)}
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onMouseEnter={() => setHover(n.href)}
                onFocus={() => setHover(n.href)}
                onBlur={() => setHover(null)}
                aria-current={active === n.href ? 'true' : undefined}
                className={active === n.href ? styles.on : undefined}
              >
                {spot === n.href && (
                  <motion.span
                    layoutId="navSpot"
                    className={styles.spot}
                    transition={
                      reduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                  />
                )}
                <span className={styles.label}>{n.label}</span>
              </a>
            ))}
          </nav>

          <a
            className={`${styles.cta} btn btn-blue`}
            href={CTA}
            target="_blank"
            rel="noopener noreferrer"
          >
            Vamos conversar
            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3 11L11 3M11 3H4.5M11 3v6.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>

          <button
            className={styles.menuBtn}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            <span className={`${styles.icon} ${open ? styles.iconOpen : ''}`}>
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>

          {/* Fio de progresso encostado na borda inferior da cápsula */}
          <motion.span
            className={styles.progress}
            style={{ scaleX: reduced ? 0 : progress }}
            aria-hidden="true"
          />
        </header>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              className={styles.scrim}
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            />
            <motion.div
              className={styles.sheet}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.5 }}
                >
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                </motion.a>
              ))}

              <motion.a
                className={`${styles.sheetCta} btn btn-blue`}
                href={CTA}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + NAV.length * 0.05, duration: 0.5 }}
              >
                Vamos conversar
              </motion.a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
