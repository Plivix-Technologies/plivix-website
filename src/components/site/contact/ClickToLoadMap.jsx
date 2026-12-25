"use client";

import { useState } from "react";

/** Google sets its own cookies and sees the visitor's IP address, so the map loads only when asked for. */
export default function ClickToLoadMap({ title, src, href }) {
  const [on, setOn] = useState(false);
  const size = "h-[clamp(280px,32vw,420px)] w-full";

  if (on) {
    return <iframe title={title} src={src} className={`block border-0 ${size}`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />;
  }
  return (
    <div className={`flex flex-col items-center justify-center gap-4 px-6 text-center ${size}`}>
      <button
        type="button"
        onClick={() => setOn(true)}
        className="inline-flex h-12 items-center rounded-full bg-[var(--color-accent)] px-6 text-[15px] font-semibold text-[var(--color-on-accent)] outline-none hover:bg-[var(--color-accent-hover)] focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
      >
        Show the map
      </button>
      <p className="max-w-[340px] text-[13.5px] leading-relaxed text-[var(--color-fg-muted)]">
        The map comes from Google, which may set cookies. You can also{" "}
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[var(--color-fg)]">
          open it in Google Maps
        </a>
        .
      </p>
    </div>
  );
}
