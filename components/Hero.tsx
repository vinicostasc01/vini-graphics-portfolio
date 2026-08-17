'use client';

import { useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useAnimationFrame, useReducedMotion } from 'framer-motion';
import Marquee from './ui/Marquee';
import Magnetic from './ui/Magnetic';
import Selo from './ui/Selo';
import Arrow from './ui/Arrow';
import { wa } from '@/lib/data';
import styles from './Hero.module.css';

const EASE = [0.22, 1, 0.36, 1] as const;

const CLIENTS = [
  'Atena Proteção Veicular',
  'Litoral Norte Santos FC',
  'Bem Estar Fit',
  'Felina Closet',
  'Pacgens',
  'NXZ Vendas',
  'Residencial Palace',
];

/** A frase repete 3x, então deslocar -33,333% fecha um ciclo sem emenda. */
const RIBBON = 'Portfólio • Branding • Social media • Motion • ';

/** y do início do caminho dentro do viewBox — a ponta esquerda da faixa. */
const RIBBON_LEFT_Y = 170;
const RIBBON_STROKE = 46;

export default function Hero() {
  const reduced = useReducedMotion();
  const ribbonRef = useRef<SVGTextPathElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  /**
   * A faixa é encaixada no corredor entre a base do texto e o rodapé da
   * hero. Um `top` em porcentagem quebra a cada viewport: a coluna de texto
   * muda de altura com a copy e com a quebra do headline, e a faixa acabava
   * cortando os botões. Medindo, ela encosta logo abaixo do texto sempre.
   */
  const placeRibbon = useCallback(() => {
    const svg = svgRef.current;
    const inner = innerRef.current;
    const content = contentRef.current;
    if (!svg || !inner || !content) return;

    const scale = svg.getBoundingClientRect().width / 1600;
    const halfBand = (RIBBON_STROKE * scale) / 2;
    const gap = 28;

    const leftCenter = content.getBoundingClientRect().bottom + gap + halfBand;
    const top = leftCenter - RIBBON_LEFT_Y * scale - inner.getBoundingClientRect().top;

    svg.style.top = `${Math.round(top)}px`;
  }, []);

  useEffect(() => {
    placeRibbon();
    const ro = new ResizeObserver(placeRibbon);
    if (contentRef.current) ro.observe(contentRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    document.fonts?.ready.then(placeRibbon);
    return () => ro.disconnect();
  }, [placeRibbon]);

  /** startOffset não é animável por CSS; escrito fora do ciclo de render. */
  useAnimationFrame((t) => {
    if (reduced || !ribbonRef.current) return;
    const offset = -((t / 26000) % 1) * 33.333;
    ribbonRef.current.setAttribute('startOffset', `${offset.toFixed(3)}%`);
  });

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <header className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.grid} aria-hidden="true" />

      <div className={styles.inner} ref={innerRef}>
      {/* Ancorada no bloco de colunas, não no rodapé da hero: assim a curva
          acompanha a altura real do conteúdo e cruza o card na mesma
          proporção em qualquer viewport. Corre sob o texto à esquerda e por
          trás do retrato à direita, costurando as duas metades. */}
      <motion.svg
        ref={svgRef}
        className={styles.ribbon}
        viewBox="0 0 1600 200"
        aria-hidden="true"
        focusable="false"
        initial={reduced ? false : { opacity: 0, scaleX: 0.92 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 0.75, ease: EASE }}
      >
        <defs>
          <path
            id="heroRibbonPath"
            fill="none"
            d="M-120,170 C300,152 560,162 820,144 C1000,128 1080,0 1740,-110"
          />
        </defs>
        <use href="#heroRibbonPath" className={styles.ribbonBand} />
        <text className={styles.ribbonText} dominantBaseline="middle">
          <textPath ref={ribbonRef} href="#heroRibbonPath" startOffset="0%">
            {RIBBON.repeat(3)}
          </textPath>
        </text>
      </motion.svg>

        {/* ── Coluna esquerda: texto ── */}
        <div className={styles.content} ref={contentRef}>
          <motion.div {...rise(0.15)}>
            <Image
              src="/logo-wordmark.svg"
              alt="Vini Graphics"
              width={143}
              height={52}
              className={styles.wordmark}
              priority
            />
          </motion.div>

          {/* Máscara por linha: o texto sobe por trás dela e conduz a leitura
              de cima para baixo, em vez de piscar tudo junto. */}
          <h1 className={`display ${styles.headline}`}>
            <span className={styles.lineMask}>
              <motion.span
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.24, ease: EASE }}
              >
                Design que faz
              </motion.span>
            </span>
            <span className={styles.lineMask}>
              <motion.span
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.32, ease: EASE }}
              >
                sua marca ser
              </motion.span>
            </span>
            <span className={styles.lineMask}>
              <motion.span
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1, delay: 0.4, ease: EASE }}
              >
                <em className={styles.accent}>escolhida.</em>
              </motion.span>
            </span>
          </h1>

          <motion.p className={styles.sub} {...rise(0.62)}>
            Vinícius Santos, designer gráfico. Identidade visual e social media para
            negócio que já vende no boca a boca e cansou de parecer improvisado.
          </motion.p>

          <motion.div className={styles.ctaRow} {...rise(0.74)}>
            <Magnetic>
              <a
                className="btn btn-blue"
                href={wa(
                  'Olá Vini! Vim pelo site. Quero um orçamento para a marca do meu negócio.'
                )}
                target="_blank"
                rel="noopener"
              >
                Pedir orçamento no WhatsApp <Arrow />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn-ghost" href="#trabalhos">
                Ver trabalhos <Arrow />
              </a>
            </Magnetic>
          </motion.div>

          <motion.p className={styles.ctaNote} {...rise(0.82)}>
            Resposta no mesmo dia · Orçamento e prazo antes de qualquer compromisso
          </motion.p>
        </div>

        {/* ── Coluna direita: foto ── */}
        <div className={styles.stage}>
          <motion.div
            className={styles.card}
            role="img"
            aria-label="Vinícius Santos, designer gráfico"
            initial={reduced ? false : { opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: EASE }}
          />

          {/* Selo na borda interna do card: puxa o olho de volta para a
              coluna de texto em vez de empurrar para fora da tela. */}
          <motion.div
            className={styles.seloWrap}
            initial={reduced ? false : { opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
          >
            <Magnetic strength={0.2}>
              <a
                href={wa('Olá Vini! Quero um orçamento para minha marca.')}
                target="_blank"
                rel="noopener"
                aria-label="Pedir orçamento no WhatsApp"
                className={styles.seloLink}
              >
                <Selo className={styles.selo} />
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </div>

      <motion.div className={styles.ticker} {...rise(1)}>
        <Marquee duration={38}>
          {CLIENTS.map((c) => (
            <span key={c} className={styles.client}>
              {c}
              <i />
            </span>
          ))}
        </Marquee>
      </motion.div>
    </header>
  );
}
