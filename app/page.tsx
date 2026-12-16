import Preloader from '@/components/novo/Preloader';
import { Header, RevealObserver, WorkGrid, HeroVisual, Arrow } from '@/components/novo/Client';
import { SERVICES, PROCESS, PLANS, FAQ, LINKS, PROJECTS, wa } from '@/lib/data';
import s from '@/components/novo/novo.module.css';


const CLIENTS = [
  'Atena Proteção Veicular',
  'Litoral Norte Santos FC',
  'Bem Estar Fit',
  'Felina Closet',
  'Pacgens',
  'NXZ Vendas',
  'Residencial Palace',
];

function Cta({
  href,
  children,
  variant = 'solid',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'solid' | 'ghost' | 'dark';
}) {
  const external = href.startsWith('http');
  return (
    <a
      className={`${s.btn} ${s[`btn_${variant}`]}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
    >
      <span>{children}</span>
      <span className={s.orb} aria-hidden="true">
        <Arrow />
      </span>
    </a>
  );
}

/** Título: tudo em Sora 200, o benefício em 600. Um mecanismo só na página. */
function Words({ text }: { text: string }) {
  // **trecho** marca as palavras fortes.
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  let i = 0;
  return (
    <>
      {parts.map((part, pi) => {
        const strong = part.startsWith('**');
        const words = part.replace(/\*\*/g, '').split(' ').filter(Boolean);
        return words.map((w, wi) => (
          <span
            key={`${pi}-${wi}`}
            className={`${s.word} ${strong ? s.strong : ''}`}
            style={{ ['--w' as string]: i++ }}
          >
            {w}{' '}
          </span>
        ));
      })}
    </>
  );
}

export default function Page() {
  const orcamento = wa('Olá Vini! Vim pelo site. Quero um orçamento para a marca do meu negócio.');

  return (
    <div className={s.page} id="topo">
      <RevealObserver />
      <Preloader />
      <Header />

      <main>
        {/* ───────── HERO ───────── */}
        <section className={s.hero} id="inicio">
          <div className={`${s.wrap} ${s.heroInner}`}>
            <div className={s.heroMeta} data-reveal>
              <span>Vinícius Santos — designer gráfico</span>
              <span className={s.heroMetaMid}>Identidade visual · Social media · Motion</span>
              <span className={s.status}>
                <i aria-hidden="true" />
                Aceitando projetos
              </span>
            </div>

            <div className={s.heroGrid}>
              <div className={s.heroText}>
                <h1 className={s.heroTitle} data-reveal data-words>
                  <Words text="Design que faz sua marca ser **escolhida.**" />
                </h1>
                <p className={s.lead} data-reveal style={{ ['--d' as string]: '0.35s' }}>
                  Identidade visual e social media para negócio que já vende no boca a boca e{' '}
                  <strong>cansou de parecer improvisado.</strong>
                </p>
                <div className={s.ctaRow} data-reveal style={{ ['--d' as string]: '0.45s' }}>
                  <Cta href={orcamento}>Pedir orçamento no WhatsApp</Cta>
                  <Cta href="#trabalhos" variant="ghost">
                    Ver trabalhos
                  </Cta>
                </div>
                <p className={s.heroNote} data-reveal style={{ ['--d' as string]: '0.55s' }}>
                  Resposta no mesmo dia · Orçamento e prazo antes de qualquer compromisso
                </p>
              </div>

              <HeroVisual />
            </div>
          </div>

          <div className={s.heroClients} data-reveal style={{ ['--d' as string]: '0.6s' }}>
            <span className={s.label}>Já confiaram</span>
            <div className={s.marquee}>
              <ul className={s.marqueeTrack}>
                {[...CLIENTS, ...CLIENTS].map((c, i) => (
                  <li key={i} aria-hidden={i >= CLIENTS.length}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ───────── TRABALHOS ───────── */}
        <section className={s.section} id="trabalhos">
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <p className={s.label} data-reveal>
                  Trabalhos · {String(PROJECTS.length).padStart(2, '0')}
                </p>
                <h2 className={s.h2} data-reveal data-words>
                  <Words text="Marcas que agora **parecem o que já são.**" />
                </h2>
              </div>
              <p className={s.headAside} data-reveal>
                Casos abertos no Behance, com processo e aplicações. Clique em qualquer um
                para ver o projeto inteiro.
              </p>
            </div>
            <div data-reveal>
              <WorkGrid />
            </div>
          </div>
        </section>

        {/* ───────── SERVIÇOS ───────── */}
        <section className={s.section} id="servicos">
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <p className={s.label} data-reveal>
                  O que eu faço
                </p>
                <h2 className={s.h2} data-reveal data-words>
                  <Words text="Quatro frentes, **um padrão visual.**" />
                </h2>
              </div>
            </div>

            <ol className={s.services}>
              {SERVICES.map((sv) => (
                <li key={sv.id} className={s.service} data-reveal>
                  <span className={s.serviceId}>{sv.id}</span>
                  <h3 className={s.serviceName}>{sv.name}</h3>
                  <div className={s.serviceBody}>
                    <p>{sv.body}</p>
                    <ul className={s.tags}>
                      {sv.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── SOBRE (painel claro) ───────── */}
        <section className={s.panel} id="sobre">
          <div className={`${s.wrap} ${s.about}`}>
            <figure className={s.signCard} data-reveal>
              <img
                src="/assinatura-recorte.svg"
                alt="Assinatura de Vinícius Santos"
                className={s.signCardImg}
              />
              <figcaption>
                <strong>Vinícius Santos</strong>
                <span>Designer gráfico · Sergipe, atendendo o Brasil inteiro</span>
              </figcaption>
            </figure>

            <div className={s.aboutText}>
              <p className={s.labelDark} data-reveal>
                Quem faz
              </p>
              <h2 className={`${s.h2} ${s.h2Dark}`} data-reveal data-words>
                <Words text="Gente que vende de verdade e precisa parecer do **tamanho que já é.**" />
              </h2>
              <p className={s.leadDark} data-reveal>
                Sou o Vinícius Santos. Meus clientes quase sempre chegam do mesmo jeito: o
                negócio funciona, o boca a boca traz gente,{' '}
                <strong>mas a marca ainda parece feita às pressas.</strong>
              </p>
              <p className={s.bodyDark} data-reveal>
                Proteção veicular, academia, torcida organizada, loja de camisa, hamburgueria,
                moda. Meu trabalho começa entendendo o que você vende e para quem, e termina com
                os arquivos organizados na sua mão, sabendo aplicar sozinho.
              </p>

              <dl className={s.numbers} data-reveal>
                <div>
                  <dt>Trabalhando com marca desde</dt>
                  <dd>2019</dd>
                </div>
                <div>
                  <dt>Casos abertos no Behance</dt>
                  <dd>{PROJECTS.length}</dd>
                </div>
                <div>
                  <dt>Você fala comigo, não com equipe</dt>
                  <dd>1:1</dd>
                </div>
              </dl>

              <div className={s.aboutSign} data-reveal>
                <a href={LINKS.instagram} target="_blank" rel="noopener" className={s.handle}>
                  @vini_dsg <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── PROCESSO ───────── */}
        <section className={s.section} id="processo">
          <div className={s.wrap}>
            <div className={`${s.head} ${s.headCenter}`}>
              <p className={s.label} data-reveal>
                Como funciona
              </p>
              <h2 className={s.h2} data-reveal data-words>
                <Words text="Você aprova a direção **antes do desenho.**" />
              </h2>
            </div>
            <ol className={s.process} data-reveal>
              {PROCESS.map((p, i) => (
                <li key={p.step} style={{ ['--i' as string]: i }}>
                  <span className={s.node} aria-hidden="true" />
                  <span className={s.step}>{p.step}</span>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ───────── PLANOS ───────── */}
        <section className={s.section} id="planos">
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <p className={s.label} data-reveal>
                  Formatos
                </p>
                <h2 className={s.h2} data-reveal data-words>
                  <Words text="Escolha pelo **momento da sua marca.**" />
                </h2>
              </div>
              <p className={s.headAside} data-reveal>
                O valor depende do escopo, então não tem tabela. Você conta o que precisa e
                recebe <strong>valor fechado e prazo no mesmo dia.</strong>
              </p>
            </div>

            <div className={s.plans}>
              {PLANS.map((p) => (
                <article
                  key={p.name}
                  className={`${s.plan} ${p.featured ? s.planFeatured : ''}`}
                  data-reveal
                >
                  <span className={s.planTag}>{p.tag}</span>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <Cta
                    href={wa(`Olá Vini! Vim pelo site e me interessei pelo formato ${p.name}.`)}
                    variant={p.featured ? 'dark' : 'ghost'}
                  >
                    Quero esse formato
                  </Cta>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── DÚVIDAS ───────── */}
        <section className={s.section} id="duvidas">
          <div className={`${s.wrap} ${s.faq}`}>
            <div className={s.faqSide}>
              <p className={s.label} data-reveal>
                Dúvidas
              </p>
              <h2 className={s.h2} data-reveal data-words>
                <Words text="O que todo mundo **pergunta antes.**" />
              </h2>
              <a
                className={s.helpCard}
                href={wa('Olá Vini! Tenho uma dúvida antes de pedir orçamento.')}
                target="_blank"
                rel="noopener"
                data-reveal
              >
                <span className={s.helpDot} aria-hidden="true" />
                <span>
                  <strong>Sua dúvida não está aqui?</strong>
                  <span>Me chama no WhatsApp, respondo no mesmo dia.</span>
                </span>
                <Arrow />
              </a>
            </div>
            <div className={s.faqList}>
              {FAQ.map((f, i) => (
                <details key={f.q} className={s.faqItem} open={i === 0} data-reveal>
                  <summary>
                    {f.q}
                    <span className={s.plus} aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── CTA FINAL ───────── */}
        <section className={s.final}>
          <div className={s.wrap}>
            <div className={s.finalFrame} data-reveal>
              <div className={s.finalInner}>
                <img src="/assinatura-recorte.svg" alt="" aria-hidden="true" className={s.finalSign} />
                <h2 className={s.finalTitle}>
                  Sua marca, do <strong>tamanho que ela já é.</strong>
                </h2>
                <p className={s.finalNote}>
                  Me conta o que você vende, o prazo e onde a marca vai aparecer. Eu volto com
                  caminho e orçamento no mesmo dia.
                </p>
                <Cta href={orcamento}>Começar pelo WhatsApp</Cta>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.wrap}>
          <div className={s.footerTop}>
            <img src="/logo-wordmark.svg" alt="Vini Graphics" width={143} height={52} className={s.footerLogo} />
            <nav aria-label="Redes">
              <a href={LINKS.behance} target="_blank" rel="noopener">
                Behance
              </a>
              <a href={LINKS.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </nav>
          </div>
          <img src="/logo-wordmark.svg" alt="" aria-hidden="true" className={s.footerGiant} />
          <div className={s.footerBottom}>
            <span>
              © {new Date().getFullYear()} Vini Graphics. <strong>Todos os direitos reservados.</strong>
            </span>
            <span>Atendendo o Brasil inteiro, de Sergipe.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
