"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  CalculatorIcon,
  Chat01Icon,
  ChartLineIcon,
  Clock01Icon,
  Dashboard01Icon,
  HandshakeIcon,
  Invoice01Icon,
  KanbanIcon,
  Mail01Icon,
  Moon01Icon,
  PaintBrush01Icon,
  Pen01Icon,
  Target01Icon,
  UserGroupIcon,
  Video01Icon,
} from "@animateicons/react/huge";
import { useIconHover } from "@animateicons/react";
import { SmartPhone } from "../icons";
import { SECTION_X, WRAP } from "../ui";
import ProductName from "./ProductName";

const ICONS = {
  brush: PaintBrush01Icon,
  calculator: CalculatorIcon,
  chart: ChartLineIcon,
  chat: Chat01Icon,
  clock: Clock01Icon,
  dashboard: Dashboard01Icon,
  handshake: HandshakeIcon,
  invoice: Invoice01Icon,
  kanban: KanbanIcon,
  mail: Mail01Icon,
  moon: Moon01Icon,
  pen: Pen01Icon,
  target: Target01Icon,
  users: UserGroupIcon,
  video: Video01Icon,
};

// The shared Plivix spring: one shape turns into another.
const morph = { type: "spring", visualDuration: 0.35, bounce: 0.15 };

function ViewButton({ view, on, onChoose, pillId, panelId }) {
  const { ref, triggerProps } = useIconHover({ trigger: "both" });
  const Icon = ICONS[view.icon];
  return (
    <li className="relative">
      {on ? (
        <motion.span
          layoutId={pillId}
          aria-hidden
          className="absolute inset-0 bg-[var(--color-bg-elev)] shadow-[inset_0_0_0_1px_var(--color-line)]"
          style={{ borderRadius: 18 }}
        />
      ) : null}
      <button
        type="button"
        aria-pressed={on}
        aria-controls={panelId}
        {...triggerProps}
        onClick={(e) => {
          triggerProps.onClick?.(e);
          onChoose();
        }}
        className={`relative flex w-full flex-col rounded-[18px] px-4 py-3 text-start outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] ${
          on ? "text-[var(--color-fg)]" : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
        }`}
      >
        <span className="flex min-h-7 items-center gap-3 text-[17px] font-medium">
          {Icon ? <Icon ref={ref} size={20} aria-hidden /> : <SmartPhone className="h-5 w-5" aria-hidden />}
          {view.label}
        </span>
        <AnimatePresence initial={false}>
          {on ? (
            <motion.span
              key="text"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="block overflow-hidden ps-8"
            >
              <span className="block pb-1 pt-1 text-[15px] leading-relaxed text-[var(--color-fg-muted)]">{view.text}</span>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </button>
    </li>
  );
}

/**
 * One product: the list of views drives the picture. Choosing "On your phone" turns the
 * desktop window into a phone.
 */
export default function ProductSection({ product, flip = false }) {
  const [index, setIndex] = useState(0);
  const view = product.views[index];
  const stageId = `${product.id}-screen`;

  // a desktop screen is too small to read on a phone, so start with the phone one
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setIndex(product.views.findIndex((v) => v.phone));
  }, [product]);

  return (
    <MotionConfig reducedMotion="user" transition={morph}>
      <section id={product.id} aria-labelledby={`${product.id}-name`} className={`scroll-mt-20 ${SECTION_X} py-[clamp(56px,8vw,112px)]`}>
        <div className={WRAP}>
          <div className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-5 md:grid-cols-2 md:items-end">
            <div>
              <h2 id={`${product.id}-name`} className="flex text-[clamp(26px,2.4vw,32px)]">
                <ProductName name={product.name} word={product.word} />
              </h2>
              <p className="mt-6 max-w-[17ch] text-balance font-[family-name:var(--font-heading)] text-[clamp(32px,4.2vw,56px)] font-semibold leading-[1.02] tracking-[-0.045em]">
                {product.title}
              </p>
            </div>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-[var(--color-fg-muted)]">{product.lead}</p>
          </div>

          <div
            className={`mt-[clamp(28px,4vw,56px)] grid gap-6 lg:items-center lg:gap-10 ${
              flip ? "lg:grid-cols-[1fr_320px]" : "lg:grid-cols-[320px_1fr]"
            }`}
          >
            <div
              id={stageId}
              className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[clamp(20px,2.4vw,32px)] sm:aspect-[16/11] ${
                flip ? "" : "lg:order-2"
              }`}
              style={{ background: product.ground, boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.1)" }}
            >
              <motion.div
                layout
                className={`relative overflow-hidden bg-white ${view.phone ? "h-[90%]" : "w-[92%]"}`}
                style={{ aspectRatio: `${view.image.width} / ${view.image.height}`, borderRadius: view.phone ? 28 : 12, boxShadow: "0 24px 60px -20px rgba(8, 8, 8, 0.55)" }}
              >
                <AnimatePresence initial={false}>
                  <motion.div
                    key={index}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ ...morph, opacity: { duration: 0.18 } }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={view.image}
                      alt={view.alt}
                      fill
                      sizes={view.phone ? "320px" : "(min-width: 1024px) 820px, 92vw"}
                      className="object-cover object-left-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>

            <ul className={`space-y-1 ${flip ? "" : "lg:order-1"}`}>
              {product.views.map((v, i) => (
                <ViewButton
                  key={v.label}
                  view={v}
                  on={i === index}
                  onChoose={() => setIndex(i)}
                  pillId={`${product.id}-pill`}
                  panelId={stageId}
                />
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-[72ch] text-[15px] leading-relaxed text-[var(--color-fg-muted)]">{product.also}</p>
        </div>
      </section>
    </MotionConfig>
  );
}
