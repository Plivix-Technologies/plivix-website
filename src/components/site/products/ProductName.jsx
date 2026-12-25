/**
 * A product's name as Plivix writes it: the long Plivix logo followed by the
 * product alone ("Tasks"), never the typed word "Plivix" beside the P mark.
 * Paths from plivix-long-*.svg: black P and indigo letters on light surfaces,
 * all white on dark ones. Sized by the font size around it.
 */
export default function ProductName({ name, word, onDark = false, className = "" }) {
  const p = onDark ? "fill-white" : "fill-black [[data-theme=dark]_&]:fill-white";
  const letters = onDark ? "fill-white" : "fill-[#2c2163] [[data-theme=dark]_&]:fill-white";
  return (
    <span className={`inline-flex items-baseline font-[family-name:var(--font-heading)] leading-none ${className}`}>
      <span className="sr-only">{name}</span>
      <svg aria-hidden viewBox="0 0 1032 439" className="-mb-[0.1em] h-[1.08em] w-auto shrink-0">
        <path className={p} d="M83.2 0 231.6 85.6V191.5L83.2 107.4ZM0 97.8Q3 98 129 174.7V438.7L0 362.4ZM231.6 191.5V323.4L144.3 273.2V232.8Z" />
        <path
          className={letters}
          d="M271.4 115.5H339V398H271.4ZM380.9 128.7a34.6 32.5 0 1 0 69.2 0a34.6 32.5 0 1 0-69.2 0ZM381.9 186H449.2V398H381.9ZM475.4 186H546.6L585.6 332H587.8L626.8 186H697.6L625 398H547.4ZM722.8 128.7a34.6 32.5 0 1 0 69.2 0a34.6 32.5 0 1 0-69.2 0ZM723.8 186H791V398H723.8ZM822.8 186H891L926.3 255.8 962.4 186H1030.2L971.2 292.2 1032 398H965.2L926.5 328 888.6 398H820L881.2 292.4Z"
        />
      </svg>
      <span aria-hidden className="ms-[0.28em] font-normal tracking-[-0.02em]">{word}</span>
    </span>
  );
}
