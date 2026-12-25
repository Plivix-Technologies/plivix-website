"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useIntroDone } from "@/lib/site/intro";
import { ArrowRight } from "@/components/site/icons";
import { SECTION_X, WRAP } from "../ui";
import MorphMark from "./MorphMark";
import ProductName from "./ProductName";

const STEP_MS = 1100;

/**
 * The white mark on black folds into each product's symbol once, then rests
 * as the logo. After that it answers the visitor: pointing at a product (or
 * tabbing to it) turns the mark into that product.
 */
export default function ProductsHero({ products }) {
  const reduce = useReducedMotion();
  const introDone = useIntroDone();
  const [auto, setAuto] = useState(null);
  const [chosen, setChosen] = useState(null);
  const touched = useRef(false);
  const shape = chosen ?? auto ?? "logo";

  useEffect(() => {
    if (!introDone || reduce) return;
    const steps = [...products.map((p) => p.id), null];
    let i = 0;
    const id = setInterval(() => {
      if (touched.current || i >= steps.length) return clearInterval(id);
      setAuto(steps[i++]);
    }, STEP_MS);
    return () => clearInterval(id);
  }, [introDone, reduce, products]);

  const choose = (id) => {
    touched.current = true;
    setAuto(null);
    setChosen(id);
  };

  return (
    <section className={`bg-[#080808] text-white ${SECTION_X} pb-[clamp(48px,6vw,88px)] pt-[clamp(112px,12vw,168px)]`}>
      <div className={`${WRAP} grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-10 md:grid-cols-[1.15fr_0.85fr]`}>
        <div>
          <h1 className="max-w-[11ch] text-[clamp(44px,7vw,96px)] font-semibold leading-[0.96] tracking-[-0.05em]">
            Four apps to run a company
          </h1>
          <p className="mt-6 max-w-[46ch] text-[clamp(16px,1.3vw,18px)] leading-relaxed text-white/70">
            Projects, people, accounts and email. Take one or all four. We set them up, look after them and fit them to
            the way you work.
          </p>
        </div>

        <MorphMark
          shape={shape}
          className="mx-auto w-[clamp(190px,52vw,260px)] md:row-span-2 md:w-full md:max-w-[440px]"
        />

        <nav aria-label="Products" className="self-end">
          <ul className="border-t border-white/15" onPointerLeave={() => setChosen(null)}>
            {products.map((p) => {
              const on = shape === p.id;
              return (
                <li key={p.id} className="border-b border-white/15">
                  <a
                    href={`#${p.id}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && choose(p.id)}
                    onFocus={() => choose(p.id)}
                    onBlur={() => setChosen(null)}
                    className={`group flex min-h-[60px] items-center gap-4 py-3 outline-none transition-opacity duration-200 focus-visible:underline ${
                      shape === "logo" || on ? "opacity-100" : "opacity-55"
                    }`}
                  >
                    <ProductName name={p.name} word={p.word} onDark className="text-[clamp(21px,2vw,26px)]" />
                    <span className="ms-auto hidden text-[15px] text-white/70 sm:block">{p.short}</span>
                    <ArrowRight className="ms-auto h-5 w-5 rotate-90 text-white/70 sm:ms-0" aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
