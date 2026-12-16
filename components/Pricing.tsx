'use client';

import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';
import Magnetic from './ui/Magnetic';
import Arrow from './ui/Arrow';
import { PLANS, wa } from '@/lib/data';
import s from './Sections.module.css';

export default function Pricing() {
  return (
    <section id="planos">
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h-sec">
            Escolha pelo <em>momento da marca</em>
          </h2>
          <p className={s.intro}>
            Sem tabela fixa porque nenhum projeto tem o mesmo escopo: o valor fechado sai na
            primeira conversa, junto com o prazo. Se não souber qual escolher, me manda uma
            frase sobre o negócio que eu digo qual faz mais sentido.
          </p>
        </Reveal>

        <RevealGroup className={s.plans} as="div" stagger={0.09}>
          {PLANS.map((p) => (
            <RevealItem
              key={p.name}
              className={`${s.plan} ${p.featured ? s.planFeat : ''}`}
              as="article"
            >
              <span className={s.planTag}>{p.tag}</span>
              <h3 className={s.planName}>{p.name}</h3>
              <p className={s.planBody}>{p.body}</p>

              <ul className={s.planList}>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Magnetic className={s.planCta}>
                <a
                  className={`btn ${p.featured ? 'btn-blue' : 'btn-ghost'}`}
                  href={wa(`Olá Vini! Quero orçamento do plano ${p.name}.`)}
                  target="_blank"
                  rel="noopener"
                >
                  Pedir orçamento <Arrow />
                </a>
              </Magnetic>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
