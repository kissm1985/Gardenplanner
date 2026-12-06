import { niceStep, type View } from '../viewport';

export const RULER = 22; // px

const fmt = (cm: number) => (Math.abs(cm) >= 100 && cm % 100 === 0 ? `${cm / 100} m` : `${cm}`);

/** Screen-space rulers in cm along the top and left edges. The area's own extent (0…span) is marked; outside it
 * the ticks are faint and unlabelled, so the ruler reads from 0 at the area's edge. */
export function Rulers({ view, w, h, spanW, spanH }: { view: View; w: number; h: number; spanW?: number; spanH?: number }) {
  const step = niceStep(view.s, 56);
  const sub = step / (step % 5 === 0 ? 5 : 2);
  const ticks = (len: number, offset: number) => {
    const out: { px: number; v: number; major: boolean }[] = [];
    const start = Math.floor((RULER - offset) / view.s / sub) * sub;
    const end = (len - offset) / view.s;
    for (let v = start; v <= end; v += sub) {
      const px = v * view.s + offset;
      if (px >= RULER) out.push({ px, v: Math.round(v), major: Math.round(v) % step === 0 });
    }
    return out;
  };
  const tx = ticks(w, view.tx);
  const ty = ticks(h, view.ty);
  const out = (v: number, span?: number) => span != null && (v < 0 || v > span);
  const band = (offset: number, span: number | undefined, len: number) => {
    if (span == null) return null;
    const a = Math.max(RULER, offset);
    const b = Math.min(len, offset + span * view.s);
    return b > a ? [a, b - a] : null;
  };
  const bx = band(view.tx, spanW, w);
  const by = band(view.ty, spanH, h);
  return (
    <g className="rulers" pointerEvents="none" aria-hidden="true">
      <rect className="ruler-bg" x={0} y={0} width={w} height={RULER} />
      <rect className="ruler-bg" x={0} y={0} width={RULER} height={h} />
      {bx && <rect className="ruler-span" x={bx[0]} y={0} width={bx[1]} height={RULER} />}
      {by && <rect className="ruler-span" x={0} y={by[0]} width={RULER} height={by[1]} />}
      {tx.map((t) => (
        <g key={`x${t.v}`} className={out(t.v, spanW) ? 'is-out' : undefined}>
          <line x1={t.px} x2={t.px} y1={t.major ? 8 : 15} y2={RULER} className="ruler-tick" />
          {t.major && !out(t.v, spanW) && (
            <text x={t.px + 3} y={11} className="ruler-label">
              {fmt(t.v)}
            </text>
          )}
        </g>
      ))}
      {ty.map((t) => (
        <g key={`y${t.v}`} className={out(t.v, spanH) ? 'is-out' : undefined}>
          <line y1={t.px} y2={t.px} x1={t.major ? 8 : 15} x2={RULER} className="ruler-tick" />
          {t.major && !out(t.v, spanH) && (
            <text transform={`translate(11 ${t.px + 3}) rotate(90)`} className="ruler-label">
              {fmt(t.v)}
            </text>
          )}
        </g>
      ))}
      <rect className="ruler-corner" x={0} y={0} width={RULER} height={RULER} />
      <text x={RULER / 2} y={RULER / 2 + 3} textAnchor="middle" className="ruler-label">
        cm
      </text>
    </g>
  );
}
