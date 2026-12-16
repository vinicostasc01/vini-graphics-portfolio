'use client';

import { useEffect, useRef, useState } from 'react';
import { finishPreloader } from './gate';
import { SIGNATURE, SIGNATURE_STROKES, LOGO, type Shape } from './shapes';
import s from './novo.module.css';

/**
 * Preloader: a assinatura se escreve, vira poeira e se reorganiza na logo;
 * depois a cortina sobe e revela a página.
 *
 * A escrita corre pela linha central do traço (SIGNATURE_STROKES), na ordem
 * da caneta: uma máscara com a espessura local do traço vai sendo pintada
 * ponto a ponto e só deixa aparecer a tinta por onde a caneta já passou.
 *
 * Tudo acontece num canvas só. Os dois desenhos são amostrados numa grade
 * (cada ponto preenchido vira uma partícula) e as partículas são pareadas
 * na ordem da esquerda para a direita, então o fluxo da assinatura para a
 * logo segue a direção da escrita.
 *
 * Roda inteiro na primeira visita da sessão; nas seguintes só mostra a logo
 * por um instante. Clique, toque ou tecla pulam direto para a saída. Com
 * movimento reduzido ele nem aparece.
 */

type Sampled = {
  pts: Float32Array; // x, y relativos ao centro, em px CSS
  count: number;
  crisp: HTMLCanvasElement; // desenho nítido no tamanho da tela (com DPR)
  w: number;
  h: number;
  scale: number; // unidades do desenho -> px CSS
  ox: number; // canto da caixa da tinta, em unidades do desenho
  oy: number;
};

/** Segmentos da caneta já em px CSS, relativos ao canto do desenho. */
type Pen = {
  seg: Float32Array; // x1, y1, x2, y2, largura, início (comprimento acumulado), comprimento
  n: number;
  total: number;
};

function buildPen(shape: Sampled): Pen {
  const seg: number[] = [];
  let acc = 0;
  for (const st of SIGNATURE_STROKES) {
    for (let i = 0; i + 5 < st.length; i += 3) {
      const x1 = (st[i] - shape.ox) * shape.scale;
      const y1 = (st[i + 1] - shape.oy) * shape.scale;
      const x2 = (st[i + 3] - shape.ox) * shape.scale;
      const y2 = (st[i + 4] - shape.oy) * shape.scale;
      const w = Math.max(st[i + 2], st[i + 5]) * shape.scale;
      const len = Math.hypot(x2 - x1, y2 - y1);
      seg.push(x1, y1, x2, y2, w, acc, len);
      acc += len;
    }
  }
  return { seg: new Float32Array(seg), n: seg.length / 7, total: acc };
}

/** Posição de cada partícula ao longo da escrita (0 a 1), pelo segmento mais próximo. */
function writingOrder(shape: Sampled, pen: Pen) {
  const key = new Float32Array(shape.count);
  for (let i = 0; i < shape.count; i++) {
    const px = shape.pts[i * 2] + shape.w / 2;
    const py = shape.pts[i * 2 + 1] + shape.h / 2;
    let best = Infinity;
    let at = 0;
    for (let j = 0; j < pen.n; j++) {
      const o = j * 7;
      const x1 = pen.seg[o], y1 = pen.seg[o + 1], x2 = pen.seg[o + 2], y2 = pen.seg[o + 3];
      const len = pen.seg[o + 6] || 1e-6;
      let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / (len * len);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const dx = x1 + (x2 - x1) * t - px;
      const dy = y1 + (y2 - y1) * t - py;
      const d = dx * dx + dy * dy;
      if (d < best) {
        best = d;
        at = pen.seg[o + 5] + len * t;
      }
    }
    key[i] = at / pen.total;
  }
  return key;
}

const INK = '255, 255, 255'; // só branco: nada de cor na intro

function bbox(shape: Shape) {
  const k = shape.w < 400 ? 8 : 1;
  const c = document.createElement('canvas');
  c.width = Math.ceil(shape.w * k);
  c.height = Math.ceil(shape.h * k);
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.scale(k, k);
  for (const d of shape.paths) ctx.fill(new Path2D(d));
  const { data, width, height } = ctx.getImageData(0, 0, c.width, c.height);
  let x0 = width, y0 = height, x1 = 0, y1 = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 20) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }
  return { x: x0 / k, y: y0 / k, w: (x1 - x0 + 1) / k, h: (y1 - y0 + 1) / k };
}

function sample(shape: Shape, maxW: number, maxH: number, step: number, dpr: number): Sampled {
  const b = bbox(shape);
  const scale = Math.min(maxW / b.w, maxH / b.h);
  const w = Math.ceil(b.w * scale);
  const h = Math.ceil(b.h * scale);

  const draw = (ctx: CanvasRenderingContext2D, k: number) => {
    ctx.setTransform(scale * k, 0, 0, scale * k, -b.x * scale * k, -b.y * scale * k);
    ctx.fillStyle = '#fff';
    for (const d of shape.paths) ctx.fill(new Path2D(d));
  };

  // Amostra em px CSS.
  const probe = document.createElement('canvas');
  probe.width = w;
  probe.height = h;
  const pctx = probe.getContext('2d', { willReadFrequently: true })!;
  draw(pctx, 1);
  const { data } = pctx.getImageData(0, 0, w, h);

  const list: number[] = [];
  for (let y = step / 2; y < h; y += step) {
    for (let x = step / 2; x < w; x += step) {
      const a = data[(Math.floor(y) * w + Math.floor(x)) * 4 + 3];
      if (a > 110) list.push(x - w / 2, y - h / 2);
    }
  }

  const crisp = document.createElement('canvas');
  crisp.width = Math.ceil(w * dpr);
  crisp.height = Math.ceil(h * dpr);
  draw(crisp.getContext('2d')!, dpr);

  return { pts: new Float32Array(list), count: list.length / 2, crisp, w, h, scale, ox: b.x, oy: b.y };
}

/**
 * Ordena os pontos (pela ordem da escrita, se houver, senão da esquerda para
 * a direita) e completa até n repetindo pontos ao acaso.
 */
function ordered(src: Sampled, n: number, order?: Float32Array) {
  const idx: number[] = [];
  for (let i = 0; i < src.count; i++) idx.push(i);
  while (idx.length < n) idx.push(Math.floor(Math.random() * src.count));
  const key = order
    ? (i: number) => order[i]
    : (i: number) => src.pts[i * 2] + src.pts[i * 2 + 1] * 0.18;
  idx.sort((a, b) => key(a) - key(b));
  const out = new Float32Array(n * 2);
  idx.forEach((p, i) => {
    out[i * 2] = src.pts[p * 2];
    out[i * 2 + 1] = src.pts[p * 2 + 1];
  });
  return out;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);


const SEEN_KEY = 'vg-preloader-visto';

// Linha do tempo (ms). A versão curta é para quem já viu nesta sessão.
const FULL = { wait: 250, write: 2200, holdSig: 350, morph: 1500, holdLogo: 450 };
const EXIT_MS = 950;

type Phase = 'wait' | 'write' | 'holdSig' | 'morph' | 'holdLogo' | 'exit' | 'gone';

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<'run' | 'exit' | 'gone'>('run');

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setState('gone');
      finishPreloader();
      return;
    }

    const short = sessionStorage.getItem(SEEN_KEY) === '1';
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const html = document.documentElement;

    // Trava a rolagem (inclusive a do Lenis, que escuta a janela) enquanto roda.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    const block = (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    const blockOpts = { capture: true, passive: false } as const;
    window.addEventListener('wheel', block, blockOpts);
    window.addEventListener('touchmove', block, blockOpts);

    let W = 0, H = 0, dpr = 1, cx = 0, cy = 0;
    let sig: Sampled, logo: Sampled;
    let pen: Pen = { seg: new Float32Array(0), n: 0, total: 1 };
    const mask = document.createElement('canvas');
    let N = 0;
    let sigT = new Float32Array(0), logoT = new Float32Array(0);
    let x = new Float32Array(0), y = new Float32Array(0);
    let sx = new Float32Array(0), sy = new Float32Array(0);
    let delay = new Float32Array(0), bx = new Float32Array(0), by = new Float32Array(0);
    let hot = new Uint8Array(0);
    let dot = 2;

    let phase: Phase = short ? 'holdLogo' : 'wait';
    let phaseStart = performance.now();
    const t0 = phaseStart;
    const total = short ? 500 : FULL.wait + FULL.write + FULL.holdSig + FULL.morph + FULL.holdLogo;
    let raf = 0;
    let exitTimer = 0;

    const layout = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      cx = W / 2;
      cy = H * 0.48;

      const mobile = W < 700;
      dot = mobile ? 1.7 : 2.3;
      sig = sample(SIGNATURE, Math.min(W * (mobile ? 0.88 : 0.62), 860), H * 0.4, dot, dpr);
      logo = sample(LOGO, mobile ? W * 0.5 : Math.min(W * 0.26, 380), H * 0.2, dot, dpr);
      pen = buildPen(sig);
      mask.width = sig.crisp.width;
      mask.height = sig.crisp.height;

      N = Math.max(sig.count, logo.count);
      sigT = ordered(sig, N, writingOrder(sig, pen));
      logoT = ordered(logo, N);
      x = new Float32Array(N);
      y = new Float32Array(N);
      sx = new Float32Array(N);
      sy = new Float32Array(N);
      delay = new Float32Array(N);
      bx = new Float32Array(N);
      by = new Float32Array(N);
      hot = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        sx[i] = x[i] = sigT[i * 2];
        sy[i] = y[i] = sigT[i * 2 + 1];
        // Sai na ordem da escrita, com ruído para não virar fila.
        delay[i] = (i / N) * 0.62 + Math.random() * 0.2;
        const ang = Math.random() * Math.PI * 2;
        const amp = 30 + Math.random() * (mobile ? 70 : 140);
        bx[i] = Math.cos(ang) * amp;
        by[i] = Math.sin(ang) * amp * 0.7 - 20;
      }
    };

    const drawCrisp = (shape: Sampled, alpha: number) => {
      if (alpha <= 0.002) return;
      ctx.globalAlpha = alpha;
      ctx.drawImage(shape.crisp, cx - shape.w / 2, cy - shape.h / 2, shape.w, shape.h);
      ctx.globalAlpha = 1;
    };

    /** Pinta a máscara pela linha central até `upTo` e deixa passar a tinta coberta. */
    const drawWriting = (upTo: number) => {
      const m = mask.getContext('2d')!;
      m.globalCompositeOperation = 'source-over';
      m.setTransform(1, 0, 0, 1, 0, 0);
      m.clearRect(0, 0, mask.width, mask.height);
      m.setTransform(dpr, 0, 0, dpr, 0, 0);
      m.lineCap = 'round';
      m.lineJoin = 'round';
      m.strokeStyle = '#fff';
      let tipX = 0, tipY = 0;
      const seg = pen.seg;
      for (let j = 0; j < pen.n; j++) {
        const o = j * 7;
        const start = seg[o + 5];
        if (start >= upTo) break;
        const f = Math.min(1, (upTo - start) / (seg[o + 6] || 1));
        tipX = seg[o] + (seg[o + 2] - seg[o]) * f;
        tipY = seg[o + 1] + (seg[o + 3] - seg[o + 1]) * f;
        m.lineWidth = seg[o + 4];
        m.beginPath();
        m.moveTo(seg[o], seg[o + 1]);
        m.lineTo(tipX, tipY);
        m.stroke();
      }
      m.globalCompositeOperation = 'source-in';
      m.setTransform(1, 0, 0, 1, 0, 0);
      m.drawImage(sig.crisp, 0, 0);
      ctx.drawImage(mask, cx - sig.w / 2, cy - sig.h / 2, sig.w, sig.h);
      return { x: cx - sig.w / 2 + tipX, y: cy - sig.h / 2 + tipY };
    };

    const drawPen = (gx: number, gy: number, alpha: number) => {
      const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 42);
      g.addColorStop(0, `rgba(${INK}, ${0.4 * alpha})`);
      g.addColorStop(0.35, `rgba(${INK}, ${0.09 * alpha})`);
      g.addColorStop(1, `rgba(${INK}, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(gx - 42, gy - 42, 84, 84);
      ctx.fillStyle = `rgba(255,255,255,${0.95 * alpha})`;
      ctx.beginPath();
      ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawParticles = () => {
      const sz = dot * 0.86;
      const h = sz / 2;
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < N; i++) if (!hot[i]) ctx.fillRect(cx + x[i] - h, cy + y[i] - h, sz, sz);
      ctx.globalAlpha = 0.6;
      for (let i = 0; i < N; i++) if (hot[i]) ctx.fillRect(cx + x[i] - h, cy + y[i] - h, sz, sz);
      ctx.globalAlpha = 1;
    };

    const go = (next: Phase, now: number) => {
      phase = next;
      phaseStart = now;
    };

    const startExit = () => {
      if (phase === 'exit' || phase === 'gone') return;
      phase = 'exit';
      if (counter.current) counter.current.textContent = '100';
      setState('exit');
      // As entradas da página começam junto com a cortina subindo.
      finishPreloader();
      html.style.overflow = prevOverflow;
      window.removeEventListener('wheel', block, blockOpts);
      window.removeEventListener('touchmove', block, blockOpts);
      exitTimer = window.setTimeout(() => {
        phase = 'gone';
        sessionStorage.setItem(SEEN_KEY, '1');
        setState('gone');
      }, EXIT_MS);
    };

    const frame = (now: number) => {
      raf = 0;
      if (phase === 'exit' || phase === 'gone') return;
      const el = now - phaseStart;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      if (counter.current) {
        const pct = Math.min(99, Math.floor(((now - t0) / total) * 100));
        counter.current.textContent = String(pct).padStart(2, '0');
      }

      if (phase === 'wait') {
        if (el > FULL.wait) go('write', now);
      } else if (phase === 'write') {
        // Velocidade de caneta: arranca rápido e assenta no fim.
        const t = clamp01(el / FULL.write);
        const r = t < 1 ? 1 - Math.pow(1 - t, 1.6) * (1 - t * 0.35) : 1;
        const tip = drawWriting(r * pen.total);
        drawPen(tip.x, tip.y, Math.min(1, t * 8) * (1 - Math.pow(t, 6)));
        if (t >= 1) go('holdSig', now);
      } else if (phase === 'holdSig') {
        drawCrisp(sig, 1);
        if (el > FULL.holdSig) go('morph', now);
      } else if (phase === 'morph') {
        const T = clamp01(el / FULL.morph);
        drawCrisp(sig, Math.max(0, 1 - el / 140));
        for (let i = 0; i < N; i++) {
          const local = clamp01((T - delay[i] * 0.42) / 0.58);
          const e = easeInOut(local);
          const arc = Math.sin(local * Math.PI);
          x[i] = sx[i] + (logoT[i * 2] - sx[i]) * e + bx[i] * arc;
          y[i] = sy[i] + (logoT[i * 2 + 1] - sy[i]) * e + by[i] * arc;
          hot[i] = arc > 0.2 ? 1 : 0;
        }
        // Perto do fim, a logo nítida assume por cima das partículas.
        const crisp = clamp01((T - 0.82) / 0.18);
        ctx.globalAlpha = 1 - crisp;
        drawParticles();
        drawCrisp(logo, crisp);
        if (T >= 1) go('holdLogo', now);
      } else if (phase === 'holdLogo') {
        drawCrisp(logo, short ? clamp01(el / 260) : 1);
        if (el > (short ? 500 : FULL.holdLogo)) {
          startExit();
          return;
        }
      }
      raf = requestAnimationFrame(frame);
    };

    layout();
    raf = requestAnimationFrame(frame);

    // Clique, toque ou tecla: pula para a saída.
    const skip = () => startExit();
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'exit' || phase === 'gone') return;
      e.preventDefault();
      startExit();
    };
    const el = root.current!;
    el.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', onKey);

    const onResize = () => {
      if (phase === 'exit' || phase === 'gone') return;
      layout();
      // Recomeçar a escrita num tamanho novo seria estranho: vai para a logo.
      if (phase !== 'holdLogo') go('holdLogo', performance.now());
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      html.style.overflow = prevOverflow;
      window.removeEventListener('wheel', block, blockOpts);
      window.removeEventListener('touchmove', block, blockOpts);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      el.removeEventListener('pointerdown', skip);
    };
  }, []);

  if (state === 'gone') return null;

  return (
    <div ref={root} className={s.preloader} data-state={state} aria-hidden="true">
      <canvas ref={canvasRef} className={s.preloaderCanvas} />
      <span className={s.preloaderName}>Vini Graphics</span>
      <span className={s.preloaderCount}>
        <span ref={counter}>00</span>
      </span>
    </div>
  );
}
