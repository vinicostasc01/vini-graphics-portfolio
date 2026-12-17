import Preloader from '@/components/novo/Preloader';
import Motion from '@/components/novo/Motion';
import {
  Header,
  RevealObserver,
  WorkGrid,
  HeroVisual,
  Arrow,
  ReelGrid,
  type Reel,
} from '@/components/novo/Client';
import { SERVICES, PROCESS, PLANS, FAQ, LINKS, PROJECTS, wa } from '@/lib/data';
import s from '@/components/novo/novo.module.css';


/** Reels editados para a X5 Med: os 6 escolhidos entre os de maior alcance entre 16/out e 16/dez de 2026
 *  (visualizações lidas no perfil @x5med em 16/12/2026). */
const REELS: Reel[] = [
  { code: 'De9-9pMuCIw', title: 'Faturar não é prosperar', who: 'Dr. Fábio Rodrigues', date: '26 out', views: '85,7 mil' },
  { code: 'Derh8fSID4-', title: 'A resposta para qualquer problema da clínica', who: 'Dr. Fábio Rodrigues', date: '19 out', views: '19,1 mil' },
  { code: 'DfF0PMMuAsl', title: 'Emprego com CNPJ', who: 'Patrício Darvisson', date: '29 out', views: '6,8 mil' },
  { code: 'DfIEc5HODtl', title: 'Crescer é cuidar menos?', who: 'Dra. Patrícia Santiago', date: '30 out', views: '3,2 mil' },
  { code: 'DgPaklwu3ff', title: 'É hoje: começa a Imersão EscalaMed', who: 'Imersão EscalaMed', date: '27 nov', views: '1,9 mil' },
  { code: 'DgbANeTOta0', title: 'Obrigado: três dias em Alphaville', who: 'Retrospectiva EscalaMed', date: '1 dez', views: '1,2 mil' },
  // Collab X5 Med × Terapêutica Estéreis (@terapeutica.estereis), motion sobre vídeo.
  { code: 'DfAArQAo2gV', title: 'Mais pacientes ou vender melhor?', who: 'X5 Med × Terapêutica Estéreis', date: '27 out', views: '1,1 mil', tag: 'Parceria · motion + vídeo' },
];

const ZYRUX = {
  site: 'https://zyrux.com.br',
  cases: [
    { slug: 'lumi', title: 'Lumi Estética', kind: 'Landing page + carrossel de case', href: 'https://lumi.zyrux.com.br' },
    { slug: 'rota-segura', title: 'Rota Segura', kind: 'Proteção veicular · landing page', href: 'https://rotasegura.zyrux.com.br' },
    { slug: 'sol-nascente', title: 'Sol Nascente', kind: 'Energia solar · landing page', href: 'https://solnascente.zyrux.com.br' },
  ],
  brand: [
    { slug: 'bem-vindo', h: 1000, caption: 'Post de apresentação do time', alt: 'Arte “Bem-vindo à Zyrux” com o astronauta da marca e os três fundadores' },
  ],
};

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
      data-magnetic="0.22"
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
    >
      <span className={s.btnLabel}>
        <span data-text={typeof children === 'string' ? children : undefined}>{children}</span>
      </span>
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
      <Motion />
      <Preloader />
      <Header />

      <main>
        {/* ───────── HERO ───────── */}
        <section className={s.hero} id="inicio" data-lantern>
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

        {/* ───────── ZYRUX (painel claro) ───────── */}
        <section className={s.panel} id="zyrux" data-grow>
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <p className={s.labelDark} data-reveal>
                  Zyrux · estúdio
                </p>
                <h2 className={`${s.h2} ${s.h2Dark}`} data-reveal data-words>
                  <Words text="Marca, site e sistema **no mesmo time.**" />
                </h2>
              </div>
              <p className={`${s.headAside} ${s.headAsideDark}`} data-reveal>
                A Zyrux é o estúdio de estratégia, design e tecnologia que toco com o Júlio e o
                Genisson. Lá eu cuido de <strong>design e estratégia</strong>: a identidade, o site
                e o conteúdo abaixo saíram daqui.
              </p>
            </div>

            <a
              className={s.zySite}
              href={ZYRUX.site}
              target="_blank"
              rel="noopener"
              data-reveal
              data-tilt="2"
             
            >
              <span className={s.zyBrowser}>
                <span className={s.zyDots} aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className={s.zyUrl}>zyrux.com.br</span>
              </span>
              <img
                src="/zyrux/site-1600.webp"
                srcSet="/zyrux/site-900.webp 900w, /zyrux/site-1600.webp 1600w"
                sizes="(max-width: 1320px) 94vw, 1280px"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                alt="Página inicial do site da Zyrux: “Marca, site e sistema feitos pelo mesmo time.”"
              />
              <span className={s.zySiteBar}>
                <span>
                  <strong>Site da Zyrux</strong>
                  <span>Marca, copy, design e publicação</span>
                </span>
                <span className={s.zyGo}>
                  Ver site no ar
                  <span className={s.orb} aria-hidden="true">
                    <Arrow />
                  </span>
                </span>
              </span>
            </a>

            <ul className={s.zyCases}>
              {ZYRUX.cases.map((c, i) => (
                <li key={c.slug} data-reveal style={{ '--d': `${i * 0.08}s` } as React.CSSProperties}>
                  <a className={s.zyCase} href={c.href} target="_blank" rel="noopener">
                    <span className={s.zyMedia} data-tilt="6">
                      <img
                        src={`/zyrux/${c.slug}-640.webp`}
                        srcSet={`/zyrux/${c.slug}-640.webp 640w, /zyrux/${c.slug}-1200.webp 1200w`}
                        sizes="(max-width: 760px) 92vw, 410px"
                        width={1200}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        alt={`Carrossel de case da Zyrux para ${c.title}`}
                      />
                    </span>
                    <span className={s.zyMeta}>
                      <span>
                        <strong>{c.title}</strong>
                        <span>{c.kind}</span>
                      </span>
                      <span className={s.zyArrow} aria-hidden="true">
                        <Arrow />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className={s.zyBrand}>
              <p className={s.labelDark} data-reveal>
                Identidade e conteúdo da Zyrux
              </p>
              {ZYRUX.brand.map((b) => (
                <figure key={b.slug} className={s.zyStrip} data-reveal>
                  <img
                    src={`/zyrux/${b.slug}-1200.webp`}
                    srcSet={`/zyrux/${b.slug}-1200.webp 1200w, /zyrux/${b.slug}-2400.webp 2400w`}
                    sizes="(max-width: 1320px) 94vw, 1280px"
                    width={2400}
                    height={b.h}
                    loading="lazy"
                    decoding="async"
                    alt={b.alt}
                  />
                  <figcaption>{b.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── EDIÇÃO DE VÍDEO ───────── */}
        <section className={s.section} id="videos">
          <div className={s.wrap}>
            <div className={s.head}>
              <div>
                <p className={s.label} data-reveal>
                  Edição de vídeo · X5 Med
                </p>
                <h2 className={s.h2} data-reveal data-words>
                  <Words text="Corte, ritmo e legenda que **seguram o feed.**" />
                </h2>
              </div>
              <p className={s.headAside} data-reveal>
                Reels que edito para a X5 Med, educação empresarial para médicos: os 6 de maior
                alcance dos últimos dois meses,{' '}
                <strong>quase 118 mil visualizações somadas</strong>, e o motion com vídeo feito em
                parceria com a Terapêutica Estéreis.
              </p>
            </div>
            <ReelGrid reels={REELS} />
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
        <section className={s.panel} id="sobre" data-grow>
          <div className={`${s.wrap} ${s.about}`}>
            <figure className={s.signCard} data-reveal data-tilt="7">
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
                  <dd data-count="2019" data-from="2000">2019</dd>
                </div>
                <div>
                  <dt>Casos abertos no Behance</dt>
                  <dd data-count={PROJECTS.length}>{PROJECTS.length}</dd>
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
                  data-tilt="3"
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
                data-magnetic="0.08"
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
              <div className={s.finalInner} data-lantern>
                <img src="/assinatura-recorte.svg" alt="" aria-hidden="true" className={s.finalSign} data-speed="0.12" />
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
          <div className={s.footerGiantWrap} data-lantern data-speed="-0.08">
            <img src="/logo-wordmark.svg" alt="" aria-hidden="true" className={s.footerGiant} />
            <img src="/logo-wordmark.svg" alt="" aria-hidden="true" className={s.footerGiantLit} />
          </div>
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
