import type { CSSProperties } from "react";
import { site } from "@/lib/site";

/** Where each letter starts, in ems and degrees: [x, y, rotation]. */
const loose = [
  [-0.04, 0.05, -7],
  [0.02, -0.1, 6],
  [0.05, 0.09, -8],
  [0.07, -0.07, 9],
  [0.12, 0.1, -10],
  [-0.03, -0.2, 7],
  [0.02, 0.16, -9],
  [0.05, -0.26, 12],
  [-0.04, 0.12, -8],
  [0.08, 0.22, 12],
  [-0.07, -0.18, -20],
  [0.04, 0.1, 9],
  [0.09, -0.24, 15],
  [0.05, 0.18, -14],
];

/** The name, set loose. Its letters lock onto the baseline as you scroll. */
export function HeroName() {
  let index = 0;

  return (
    <h1 className="hero-name">
      <span className="sr-only">{site.name}</span>
      <span aria-hidden="true">
        {site.name.split(" ").map((word) => (
          <span key={word}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((letter) => {
                const [x, y, r] = loose[index % loose.length];
                const style = { "--i": index, "--x": x, "--y": y, "--r": r } as CSSProperties;
                return (
                  <span key={index++} className="hero-letter" style={style}>
                    {letter}
                  </span>
                );
              })}
            </span>{" "}
          </span>
        ))}
      </span>
    </h1>
  );
}
