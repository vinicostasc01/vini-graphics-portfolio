'use client';

import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';
import { PROCESS } from '@/lib/data';
import s from './Sections.module.css';

export default function Process() {
  return (
    <section id="processo">
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h-sec">
            Da conversa ao <em>arquivo final</em>
          </h2>
        </Reveal>

        {/* O nome da etapa é o rótulo; a régua azul crescendo mostra a ordem. */}
        <RevealGroup className={s.steps} as="div" stagger={0.1}>
          {PROCESS.map((p) => (
            <RevealItem key={p.name} className={s.step}>
              <h3 className={s.stepName}>{p.name}</h3>
              <p className={s.stepBody}>{p.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
