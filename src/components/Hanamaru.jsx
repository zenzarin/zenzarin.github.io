// 花丸 "hanamaru": the scalloped flower circle Japanese teachers draw on excellent work.
// Drawn as a spiral in the middle plus a ring of petals around it.

const C = 50;

function petals(n = 9, r = 34, bulge = 12) {
  let d = '';
  for (let i = 0; i <= n; i += 1) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = C + r * Math.cos(a);
    const y = C + r * Math.sin(a);
    if (i === 0) {
      d += `M${x.toFixed(1)} ${y.toFixed(1)}`;
    } else {
      const mid = a - Math.PI / n;
      const cx = C + (r + bulge) * Math.cos(mid);
      const cy = C + (r + bulge) * Math.sin(mid);
      d += ` Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  return d;
}

function spiral(turns = 2.6, rMax = 25, steps = 90) {
  let d = '';
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2 - Math.PI / 2;
    const r = 3 + t * (rMax - 3);
    const x = C + r * Math.cos(a);
    const y = C + r * Math.sin(a);
    d += `${i === 0 ? 'M' : ' L'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

const PETALS = petals();
const SPIRAL = spiral();

export default function Hanamaru({ className = '', title }) {
  return (
    <svg
      className={`hanamaru ${className}`}
      viewBox="0 0 100 100"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <path d={SPIRAL} />
      <path d={PETALS} />
    </svg>
  );
}
