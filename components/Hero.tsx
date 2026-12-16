'use client';

import { motion, useReducedMotion } from 'framer-motion';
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

const LINES = ['Design que faz', 'sua marca ser', 'escolhida.'];

export default function Hero() {
  const reduced = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <header className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden="true" />

      <motion.div className={`wrap ${styles.meta}`} {...rise(0.1)}>
        <span>Vinícius Santos, designer gráfico</span>
        <span>Identidade visual, social media e motion</span>
        <span className={styles.status}>
          <i aria-hidden="true" />
          Aceitando projetos
        </span>
      </motion.div>

      <div className={`wrap ${styles.grid}`}>
        <div className={styles.content}>
          {/* Uma máscara por linha: o texto sobe por trás dela, na ordem de
              leitura. nowrap garante que cada máscara seja de fato uma linha. */}
          <h1 className={`display ${styles.headline}`}>
            {LINES.map((line, i) => (
              <span className={styles.lineMask} key={line}>
                <motion.span
                  initial={reduced ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.05, delay: 0.2 + i * 0.09, ease: EASE }}
                >
                  {i === 2 ? <em>{line}</em> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className={styles.lower}>
            <motion.p className={styles.sub} {...rise(0.6)}>
              Identidade visual e social media para negócio que já vende no boca a boca e
              cansou de parecer improvisado.
            </motion.p>

            <motion.div {...rise(0.72)}>
              <div className={styles.ctaRow}>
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
              </div>
              <p className={styles.note}>
                Resposta no mesmo dia · Orçamento e prazo antes de qualquer compromisso
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          className={styles.portrait}
          initial={reduced ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
        >
          <div className={styles.card} role="img" aria-label="Vinícius Santos" />

          {/* Selo na borda interna do card: costura as duas colunas. */}
          <div className={styles.seloWrap}>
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
          </div>
        </motion.div>
      </div>

      <motion.div className={`wrap ${styles.clients}`} {...rise(0.95)}>
        <span className="label">Já confiaram</span>
        <ul>
          {CLIENTS.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </motion.div>
    </header>
  );
}
