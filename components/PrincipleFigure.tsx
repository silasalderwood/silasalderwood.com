import type { CSSProperties } from "react";

const vars = (values: Record<string, number | string>) => values as CSSProperties;

/** Six loose values that become one. */
function Decided() {
  const starts = [
    [-150, -60],
    [-120, 70],
    [140, -70],
    [150, 55],
    [-10, -95],
    [30, 90],
  ];
  return (
    <>
      <rect x="160" y="80" width="100" height="100" rx="8" fill="none" stroke="currentColor" strokeWidth="3" />
      {starts.map(([x, y]) => (
        <circle key={`${x}${y}`} className="figure-move" style={vars({ "--x": x, "--y": y })} cx="210" cy="130" r="17" />
      ))}
    </>
  );
}

/** Three shapes that each fit exactly one hole. */
function Fitted() {
  return (
    <>
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <rect x="20" y="120" width="96" height="96" />
        <circle cx="210" cy="168" r="50" />
        <path d="M352 118l54 98H298z" />
      </g>
      <rect className="figure-move" style={vars({ "--x": 30, "--y": -110, "--r": 38 })} x="30" y="130" width="76" height="76" />
      <circle className="figure-move" style={vars({ "--x": -60, "--y": -120 })} cx="210" cy="168" r="40" />
      <path className="figure-move" style={vars({ "--x": -20, "--y": -105, "--r": -50 })} d="M352 139l37 67H315z" />
    </>
  );
}

/** A row that evens out, apart from the one part that is meant to stand out. */
function Even() {
  return (
    <>
      {Array.from({ length: 17 }, (_, i) => (
        <rect
          key={i}
          className="figure-bar"
          style={vars({ "--y": (Math.sin(i * 2.3) * 0.75).toFixed(2) })}
          x={8 + i * 24}
          y={i === 11 ? 60 : 130}
          width="13"
          height={i === 11 ? 160 : 90}
          opacity={i === 11 ? 1 : 0.5}
        />
      ))}
    </>
  );
}

const figures = [Decided, Fitted, Even];

/** Starts loose and settles with the card it sits in. */
export function PrincipleFigure({ index }: { index: number }) {
  const Figure = figures[index % figures.length];

  return (
    <svg viewBox="0 0 420 236" aria-hidden="true" fill="currentColor" className="figure">
      <Figure />
    </svg>
  );
}
