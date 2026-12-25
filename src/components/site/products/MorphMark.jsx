"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "motion/react";

/**
 * The Plivix mark is three four-sided pieces. Each product's symbol is drawn
 * with the same three pieces, so the logo can fold into any of them and back.
 * Points run top-left, top-right, bottom-right, bottom-left in a 100 x 100 box.
 */
const SHAPES = {
  // the logo, from plivix-mark-white.svg
  logo: [
    [27.8, 26.8, 52.4, 41.4, 52.4, 92, 27.8, 77.4],
    [43.8, 8, 72.2, 24.4, 72.2, 44.7, 43.8, 28.6],
    [55.4, 52.5, 72.2, 44.7, 72.2, 70, 55.4, 60.3],
  ],
  // bars on a timeline
  tasks: [
    [32, 41, 90, 41, 90, 59, 32, 59],
    [10, 16, 62, 16, 62, 34, 10, 34],
    [18, 66, 56, 66, 56, 84, 18, 84],
  ],
  // a screen on its stand
  monitor: [
    [10, 16, 90, 16, 90, 66, 10, 66],
    [43, 70, 57, 70, 59, 79, 41, 79],
    [28, 78.5, 72, 78.5, 72, 87, 28, 87],
  ],
  // a rising chart
  erp: [
    [12, 58, 33, 46, 33, 86, 12, 86],
    [67, 24, 88, 12, 88, 86, 67, 86],
    [39.5, 41, 60.5, 29, 60.5, 86, 39.5, 86],
  ],
  // an envelope: the flap and the two halves of the body
  mail: [
    [10, 29, 48, 58, 48, 82, 10, 82],
    [12, 20, 88, 20, 50, 49, 50, 49],
    [52, 58, 90, 29, 90, 82, 52, 82],
  ],
};

const path = (p) => `M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}Z`;

export default function MorphMark({ shape = "logo", duration = 0.55, className = "" }) {
  const reduce = useReducedMotion();
  const refs = useRef([]);
  const now = useRef(SHAPES[shape].map((p) => [...p]));
  const first = useRef(shape); // server HTML keeps the first shape; the rest is drawn here

  useEffect(() => {
    const to = SHAPES[shape];
    const draw = (i, points) => {
      now.current[i] = points;
      refs.current[i]?.setAttribute("d", path(points));
    };
    if (reduce) {
      to.forEach((p, i) => draw(i, [...p]));
      return;
    }
    const runs = to.map((p, i) => {
      const from = [...now.current[i]];
      return animate(0, 1, {
        type: "spring",
        visualDuration: duration,
        bounce: 0.15,
        delay: i * 0.05,
        onUpdate: (v) => draw(i, p.map((n, k) => from[k] + (n - from[k]) * v)),
      });
    });
    return () => runs.forEach((r) => r.stop());
  }, [shape, reduce, duration]);

  return (
    <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden className={className}>
      {SHAPES[first.current].map((p, i) => (
        <path key={i} ref={(el) => (refs.current[i] = el)} d={path(p)} />
      ))}
    </svg>
  );
}
