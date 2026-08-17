'use client';

import Image from 'next/image';
import Marquee from './ui/Marquee';
import Arrow from './ui/Arrow';
import { wa, LINKS } from '@/lib/data';
import s from './Footer.module.css';

export default function Footer() {
  return (
    /* O invólucro ocupa uma tela de altura e recorta o rodapé fixo lá dentro,
       que assim é revelado como cortina por baixo do conteúdo da página. */
    <div className={s.curtain}>
      <footer className={s.footer}>
        <div className={s.aurora} aria-hidden="true" />
        {/* Marca d'água: a wordmark real no lugar da palavra composta em
            Archivo, para o fundo carregar o logotipo dele e não uma imitação
            tipográfica dele. */}
        <Image
          src="/logo-wordmark.svg"
          alt=""
          aria-hidden="true"
          width={143}
          height={52}
          className={s.giant}
        />

        <a
          className={s.cta}
          href={wa('Olá Vini! Vim pelo seu portfólio e quero conversar sobre um projeto.')}
          target="_blank"
          rel="noopener"
          aria-label="Falar no WhatsApp"
        >
          <Marquee duration={22}>
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={s.ctaWord}>
                Vamos conversar
                <i className={s.marqueeDot} />
              </span>
            ))}
          </Marquee>
        </a>

        <div className={s.center}>
          <p className={s.heading}>Seu próximo projeto começa com uma conversa.</p>

          <nav className={s.links} aria-label="Redes">
            <a className={s.pill} href={LINKS.behance} target="_blank" rel="noopener">
              Behance <Arrow />
            </a>
            <a className={s.pill} href={LINKS.instagram} target="_blank" rel="noopener">
              Instagram <Arrow />
            </a>
            <a className={s.pill} href={LINKS.linkedin} target="_blank" rel="noopener">
              LinkedIn <Arrow />
            </a>
          </nav>
        </div>

        {/* Sem wordmark pequena aqui: a marca d'água atrás já é a mesma peça,
            e as duas empilhadas viravam logo sobre logo. */}
        <div className={s.bar}>
          <p className={s.copy}>© 2026 Vinícius Santos</p>

          {/* Âncora, não botão com scrollTo: o SmoothScroll intercepta
              a[href^="#"] e leva pelo Lenis. Um scrollTo nativo brigaria
              com a rolagem suavizada. */}
          <a href="#top" className={s.top} aria-label="Voltar ao topo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </footer>
    </div>
  );
}
