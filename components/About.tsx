'use client';

import Image from 'next/image';
import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';
import Counter from './ui/Counter';
import Arrow from './ui/Arrow';
import Assinatura from './ui/Assinatura';
import { LINKS } from '@/lib/data';
import s from './Sections.module.css';

const SKILLS = [
  'Identidade visual',
  'Logotipo',
  'Social media',
  'Motion & VFX',
  'Tipografia',
  'Direção de arte',
];

const PROOF = [
  'Você aprova a direção antes de eu desenhar, nada de surpresa no final',
  'Arquivos organizados por pasta e formato, prontos para publicar',
  'Do briefing à entrega você fala comigo, sem intermediário',
];

/* Única seção clara da página: quebra o preto uma vez, de propósito. */
export default function About() {
  return (
    <section id="sobre" className="paper">
      <div className="wrap">
        <Reveal>
          <h2 className="label">Quem faz</h2>
          <p className={`h-sec ${s.statement}`}>
            Gente que vende de verdade e precisa parecer do <em>tamanho que já é.</em>
          </p>
        </Reveal>

        <div className={s.aboutGrid}>
          <Reveal>
            <figure className={s.portrait}>
              <Image
                src="/vini-cutout.png"
                alt="Vinícius Santos"
                width={1176}
                height={1138}
                sizes="(max-width: 860px) 90vw, 36vw"
                className={s.portraitImg}
              />
            </figure>
          </Reveal>

          <Reveal className={s.aboutText} delay={0.1}>
            <p className={s.lead}>
              Sou o Vinícius Santos. Meus clientes quase sempre chegam do mesmo jeito: o
              negócio funciona, o boca a boca traz gente, mas a marca ainda parece feita às
              pressas.
            </p>
            <p className={s.aboutBody}>
              Proteção veicular, academia, torcida organizada, loja de camisa, hamburgueria,
              moda. Meu trabalho começa entendendo o que você vende e para quem, e termina
              com os arquivos organizados na sua mão, sabendo aplicar sozinho, sem depender
              de mim para cada peça nova.
            </p>

            <ul className={s.proof}>
              {PROOF.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            <div className={s.aboutSign}>
              <Assinatura className={s.assinatura} />
              <a className={s.handle} href={LINKS.instagram} target="_blank" rel="noopener">
                @vini_dsg <Arrow />
              </a>
            </div>
          </Reveal>
        </div>

        <RevealGroup className={s.numbers} as="div">
          <RevealItem className={s.number}>
            <span className={`display ${s.bigNum}`}>
              <Counter to={2019} from={1990} />
            </span>
            <span className={s.numLabel}>Trabalhando com marca desde</span>
          </RevealItem>
          <RevealItem className={s.number}>
            <span className={`display ${s.bigNum}`}>
              <Counter to={12} />
            </span>
            <span className={s.numLabel}>Casos abertos no Behance</span>
          </RevealItem>
          <RevealItem className={s.number}>
            <span className={`display ${s.bigNum}`}>1:1</span>
            <span className={s.numLabel}>Você fala comigo, não com equipe</span>
          </RevealItem>
        </RevealGroup>

        <Reveal as="div">
          <ul className={s.skills} aria-label="Especialidades">
            {SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
