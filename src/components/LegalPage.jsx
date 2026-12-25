"use client";

import Link from "next/link";
import { useI18n } from "@/components/I18nProvider";

const LINK =
  "text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-accent)]";

/** Plain text with links written as [text](/path), [text](https://…) or [text](mailto:…). */
function Rich({ text }) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (!m) return part;
    return m[2].startsWith("/") ? (
      <Link key={i} href={m[2]} className={LINK}>
        {m[1]}
      </Link>
    ) : (
      <a key={i} href={m[2]} className={LINK}>
        {m[1]}
      </a>
    );
  });
}

/**
 * Shared shell for the legal pages.
 * Sections: [{ id?, h: {en,bn}, p: {en,bn}, list?: {en,bn}, table?: { head, rows } }]
 * `p` is one paragraph or an array of them; `list` is an array of bullet points.
 */
export default function LegalPage({ title, intro, sections }) {
  const { t, locale } = useI18n();
  const pick = (v) => v?.[locale] || v?.en;
  const lines = (v) => [pick(v) ?? []].flat();
  // Only some texts are translated: tell browsers and screen readers which are English.
  const langOf = (v) => (locale !== "en" && !v?.[locale] ? { lang: "en-GB", dir: "ltr" } : {});
  return (
    <div className="pt-32 md:pt-40 pb-24 md:pb-32 container-edge max-w-3xl">
      <h1 {...langOf(title)} className="heading-lg text-[var(--color-fg)]">{pick(title)}</h1>
      <p className="eyebrow mt-4">{t("legal.updated")}</p>
      {intro ? (
        <p {...langOf(intro)} className="mt-8 text-[var(--color-fg-muted)] leading-relaxed">
          <Rich text={pick(intro)} />
        </p>
      ) : null}
      <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10">
        {sections.map((s, i) => (
          <section key={i} id={s.id} {...langOf(s.h)} className="scroll-mt-28">
            <h2 className="font-display text-xl md:text-2xl text-[var(--color-fg)]">{pick(s.h)}</h2>
            {lines(s.p).map((p, j) => (
              <p key={j} className="mt-3 text-[var(--color-fg-muted)] leading-relaxed">
                <Rich text={p} />
              </p>
            ))}
            {s.list ? (
              <ul className="mt-3 list-disc space-y-2 ps-5 text-[var(--color-fg-muted)] leading-relaxed">
                {lines(s.list).map((li, j) => (
                  <li key={j}>
                    <Rich text={li} />
                  </li>
                ))}
              </ul>
            ) : null}
            {s.table ? (
              <div tabIndex={0} role="region" aria-label={pick(s.h)} className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-start text-[14px] text-[var(--color-fg-muted)]">
                  <thead>
                    <tr>
                      {s.table.head.map((c) => (
                        <th key={c} scope="col" className="border-b border-[var(--color-line-strong)] py-2 pe-4 text-start font-medium text-[var(--color-fg)]">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, j) => (
                          <td key={j} className="border-b border-[var(--color-line)] py-3 pe-4 align-top leading-relaxed">
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </section>
        ))}
      </div>
    </div>
  );
}
