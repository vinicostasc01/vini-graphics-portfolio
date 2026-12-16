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

/* Mesma ordem das seções: o indicador ativo acompanha a rolagem. */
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
  const reduced = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.4 });

  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 24));

  /* Scrollspy: a seção na faixa central da tela é a ativa. */
  useEffect(() => {
    const sections = NAV.map((n) => document.querySelector(n.href)).filter(
      (el): el is HTMLElement => el instanceof HTMLElement
    );
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Menu aberto trava a página e fecha no Esc. */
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

  return (
    <>
      <header className={`${styles.bar} ${solid || open ? styles.solid : ''}`}>
        <div className={`wrap ${styles.inner}`}>
          <a href="#top" className={styles.brand} aria-label="Vini Graphics, início">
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
            <span>Vini Graphics</span>
          </a>

          <nav className={styles.links} aria-label="Navegação principal">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                aria-current={active === n.href ? 'true' : undefined}
                className={active === n.href ? styles.on : undefined}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a className={`btn btn-blue ${styles.cta}`} href={CTA} target="_blank" rel="noopener noreferrer">
            Vamos conversar
          </a>

          <button
            className={styles.menuBtn}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            <span className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}>
              <i />
              <i />
            </span>
          </button>
        </div>

        <motion.span
          className={styles.progress}
          style={{ scaleX: reduced ? 0 : progress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.sheet}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <nav className="wrap" aria-label="Menu">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {n.label}
                </motion.a>
              ))}
              <a
                className={`btn btn-blue ${styles.sheetCta}`}
                href={CTA}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                Vamos conversar
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
