import type { CSSProperties } from 'react';
import { SIGNATURE, SIGNATURE_STROKES } from './shapes';
import s from './novo.module.css';

/**
 * A assinatura se escreve como no preloader, mas em SVG puro: a tinta
 * (SIGNATURE) fica atrás de uma máscara feita da linha central do traço
 * (SIGNATURE_STROKES). Cada trecho da máscara é uma <line> que se desenha
 * com stroke-dashoffset, na ordem da caneta e com a espessura local do traço.
 *
 * Os tempos saem daqui, no servidor: a caneta arranca rápido e assenta no
 * fim (mesma curva do preloader). A animação começa quando o cartão ganha
 * `data-in` (RevealObserver). No fim, uma cópia inteira da tinta aparece por
 * cima, para nenhum ponto fora da máscara ficar faltando.
 */

const WRITE = 2.4; // segundos
const START = 0.35;

// Progresso da caneta (0 a 1) em função do tempo (0 a 1), igual ao preloader.
const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(1 - t, 1.6) * (1 - t * 0.35));

/** Tempo em que a caneta chega ao progresso p (busca binária na curva). */
function timeAt(p: number) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (ease(mid) < p) lo = mid;
    else hi = mid;
  }
  return hi;
}

type Seg = { x1: number; y1: number; x2: number; y2: number; w: number; d: number; t: number };

const SEGS: Seg[] = (() => {
  const raw: Omit<Seg, 'd' | 't'>[] = [];
  const lens: number[] = [];
  let total = 0;
  for (const st of SIGNATURE_STROKES) {
    for (let i = 0; i + 5 < st.length; i += 3) {
      const len = Math.hypot(st[i + 3] - st[i], st[i + 4] - st[i + 1]);
      raw.push({ x1: st[i], y1: st[i + 1], x2: st[i + 3], y2: st[i + 4], w: Math.max(st[i + 2], st[i + 5]) * 1.2 });
      lens.push(len);
      total += len;
    }
  }
  let acc = 0;
  return raw.map((r, i) => {
    const a = timeAt(acc / total);
    acc += lens[i];
    const b = timeAt(acc / total);
    return { ...r, d: START + a * WRITE, t: Math.max(0.001, (b - a) * WRITE) };
  });
})();

const r1 = (n: number) => Math.round(n * 10) / 10;
const r3 = (n: number) => Math.round(n * 1000) / 1000;

export default function SignatureDraw({ label }: { label: string }) {
  return (
    <svg
      className={s.signDraw}
      viewBox="28 299 976 391"
      role="img"
      aria-label={label}
      style={{ ['--done' as string]: `${START + WRITE}s` } as CSSProperties}
    >
      <defs>
        <mask id="sign-draw-mask" maskUnits="userSpaceOnUse" x="28" y="299" width="976" height="391">
          {SEGS.map((g, i) => (
            <line
              key={i}
              x1={r1(g.x1)}
              y1={r1(g.y1)}
              x2={r1(g.x2)}
              y2={r1(g.y2)}
              strokeWidth={r1(g.w)}
              pathLength={1}
              style={{ ['--d' as string]: `${r3(g.d)}s`, ['--t' as string]: `${r3(g.t)}s` } as CSSProperties}
            />
          ))}
        </mask>
      </defs>
      <path d={SIGNATURE.paths.join(' ')} mask="url(#sign-draw-mask)" />
      <path d={SIGNATURE.paths.join(' ')} className={s.signDrawFull} />
    </svg>
  );
}
