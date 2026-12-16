'use client';

import Reveal, { RevealGroup, RevealItem } from './ui/Reveal';
import { SERVICES } from '@/lib/data';
import s from './Sections.module.css';

export default function Services() {
  return (
    <section id="servicos">
      <div className="wrap">
        <Reveal className={s.head}>
          <h2 className="h-sec">
            Quatro frentes, <em>uma só direção</em>
          </h2>
        </Reveal>

        <RevealGroup className={s.serviceList} as="div">
          {SERVICES.map((sv) => (
            <RevealItem key={sv.id} className={s.service}>
              <h3 className={s.serviceName}>{sv.name}</h3>
              <div>
                <p className={s.serviceBody}>{sv.body}</p>
                <ul className={s.serviceTags}>
                  {sv.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
