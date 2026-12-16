"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  ArrowRight,
  Bell,
  Bold,
  Boxes,
  Ellipsis,
  FileText,
  Italic,
  Rocket,
  Underline,
  Users,
} from "lucide-react";

import {
  GlassActionButton,
  GlassBadge,
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
  GlassCard,
  GlassSlideToConfirm,
  GlassTabs,
} from "@/components/liquid-glass";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";
import { GlassSearch } from "@/components/liquid-glass/glass-search";
import { GlassInput, GlassInputError } from "@/components/liquid-glass/glass-input";
import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionNext,
  GlassAccordionPrevious,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { GlassToaster, toast } from "@/components/liquid-glass/glass-toast";
import { GlassDateReel } from "@/components/liquid-glass/glass-date-reel";

// Plivix palette, used for the colour the glass bends.
const LAVENDER = ["#140f30", "#6d5bd0", "#b4a6ff", "#ece7ff"];
const PILLS = ["#d4cbff", "#6d5bd0", "#140f30", "#b4a6ff", "#8f7cf0", "#ece7ff"];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* Two rows of Plivix colour sliding behind the glass, on the kit's own marquee. */
function ColourRows({ className = "" }) {
  const Row = ({ shift, seconds, reverse }) => {
    const pills = [...PILLS, ...PILLS].map((_, i) => PILLS[(i + shift) % PILLS.length]);
    return (
      <div
        data-glass-marquee
        className="flex w-max"
        style={{ "--glass-marquee-duration": `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}
      >
        {[0, 1].map((half) => (
          <div key={half} className="flex gap-3 pr-3">
            {pills.map((colour, i) => (
              <span key={i} className="h-12 w-24 shrink-0 rounded-full" style={{ background: colour }} />
            ))}
          </div>
        ))}
      </div>
    );
  };
  return (
    <div aria-hidden className={`absolute inset-0 -z-10 flex flex-col justify-center gap-3 overflow-hidden ${className}`}>
      <Row shift={0} seconds={40} />
      <Row shift={3} seconds={48} reverse />
    </div>
  );
}

/* A fine grid for clear glass to bend, as the kit's own demos use. */
function Grid() {
  const COLS = 13;
  const ROWS = 7;
  const fade = (c, r) => {
    const d = Math.hypot((c - (COLS - 1) / 2) / (COLS / 2), (r - (ROWS - 1) / 2) / (ROWS / 2));
    return Math.min(1, Math.max(0, (1 - d) / 0.45));
  };
  return (
    <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
      {Array.from({ length: COLS * ROWS }, (_, i) => (
        <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
          <span className="absolute inset-x-0 top-0 h-px bg-white/15" />
          <span className="absolute inset-y-0 left-0 w-px bg-white/15" />
        </span>
      ))}
    </div>
  );
}

function Stage({ name, verb, children, rows = false, tall = false, wide = false }) {
  return (
    <section className={`flex flex-col gap-3 ${wide ? "md:col-span-2" : ""}`}>
      <header className="flex items-baseline justify-between px-1">
        <h2 className="text-sm font-medium text-white">{name}</h2>
        <span className="font-mono text-[11px] tracking-wider text-white/40 uppercase">{verb}</span>
      </header>
      <div
        className={`relative isolate flex ${tall ? "min-h-[26rem]" : "min-h-[17rem]"} items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#1b1540] p-6`}
      >
        {rows ? <ColourRows /> : <Grid />}
        {children}
      </div>
    </section>
  );
}

const SERVICES = [
  { value: "erp", label: "Custom ERP" },
  { value: "web", label: "Website" },
  { value: "mobile", label: "Mobile app" },
  { value: "ai", label: "AI automation" },
];

const STEPS = [
  { value: "discover", title: "Discover", text: "We learn how your business runs today and where the time goes." },
  { value: "design", title: "Design", text: "You see the screens before a line of code is written." },
  { value: "build", title: "Build", text: "Weekly demos, so nothing arrives as a surprise." },
  { value: "launch", title: "Launch", text: "We ship it, train your team and hand you the code." },
];

export default function Showcase() {
  const [tab, setTab] = useState("erp");
  const [budget, setBudget] = useState(40);
  const [alerts, setAlerts] = useState(true);
  const [nda, setNda] = useState(true);
  const [service, setService] = useState(null);
  const [run, setRun] = useState(0);

  return (
    <div className="min-h-screen bg-[#140f30] px-5 py-16 text-white md:px-10">
      <GlassToaster title="Notifications" />

      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-[0.2em] text-[#d4cbff] uppercase">Plivix · Component lab</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Liquid Glass</h1>
        <p className="mt-3 max-w-xl text-white/60">
          All 20 components of the Liquid Glass UI kit, in the Plivix palette. Drag, press and hover them. This page is
          not linked from the site and is hidden from search engines.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Stage name="GlassButton" verb="Press" rows>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassButton size="lg" icon={<ArrowRight />}>Start a project</GlassButton>
              <GlassButton size="lg" material="tinted" className="bg-[#d4cbff] text-[#140f30]">
                Book a call
              </GlassButton>
            </div>
          </Stage>

          <Stage name="GlassActionButton" verb="Merge">
            <div className="flex flex-col items-center gap-5">
              <GlassActionButton
                resetKey={run}
                size="lg"
                material="tinted"
                className="bg-[#6d5bd0] text-white"
                pendingLabel="Sending"
                successLabel="Sent"
                onAction={() => wait(1400)}
                sweep={{ from: "center", colors: LAVENDER }}
              >
                Send enquiry
              </GlassActionButton>
              <button type="button" onClick={() => setRun((n) => n + 1)} className="text-sm text-white/50 hover:text-white">
                Reset
              </button>
            </div>
          </Stage>

          <Stage name="GlassTabs" verb="Travel" rows>
            <GlassTabs aria-label="Service" size="md" value={tab} onValueChange={setTab} options={SERVICES} />
          </Stage>

          <Stage name="GlassBadge" verb="Flow">
            <div className="relative w-full max-w-xs rounded-[28px] border border-white/15 p-6">
              <p className="text-2xl font-medium">Plivix POS</p>
              <p className="mt-2 text-sm leading-relaxed text-white/60">Tills, stock and receipts in one system.</p>
              <GlassBadge className="absolute -top-2.5 -right-2.5 bg-[#6d5bd0]!">New</GlassBadge>
            </div>
          </Stage>

          <Stage name="GlassSlideToConfirm" verb="Drag">
            <div className="w-full max-w-72">
              <GlassSlideToConfirm
                size="md"
                fillClassName="bg-[#d4cbff] text-[#140f30]"
                pendingLabel="Approving"
                successLabel="Approved"
                resetAfter={2400}
                onConfirm={() => wait(1200)}
              >
                Slide to approve quote
              </GlassSlideToConfirm>
            </div>
          </Stage>

          <Stage name="GlassCard" verb="Hold" rows>
            <div className="flex gap-4">
              <GlassCard live className="flex size-44 flex-col justify-between p-4">
                <p className="text-[13px] font-semibold">Projects live</p>
                <p className="text-[44px] leading-none font-light tracking-[-0.04em]">12</p>
                <p className="text-[12px] font-semibold opacity-60">Across the UK</p>
              </GlassCard>
              <GlassCard live className="hidden size-44 flex-col justify-between p-4 sm:flex">
                <p className="text-[13px] font-semibold">Uptime</p>
                <p className="text-[44px] leading-none font-light tracking-[-0.04em]">99.9%</p>
                <p className="text-[12px] font-semibold opacity-60">Last 30 days</p>
              </GlassCard>
            </div>
          </Stage>

          <Stage name="GlassButtonGroup" verb="Share" rows>
            <GlassButtonGroup aria-label="Formatting">
              <GlassButtonGroupItem aria-label="Bold"><Bold /></GlassButtonGroupItem>
              <GlassButtonGroupItem aria-label="Italic"><Italic /></GlassButtonGroupItem>
              <GlassButtonGroupItem aria-label="Underline"><Underline /></GlassButtonGroupItem>
              <GlassButtonGroupSeparator />
              <GlassButtonGroupItem>Publish</GlassButtonGroupItem>
            </GlassButtonGroup>
          </Stage>

          <Stage name="RangeSlider · Switch · Checkbox" verb="Slide · Flip · Tick">
            <div className="flex w-full max-w-sm flex-col gap-6">
              <RangeSlider label="Budget (£k)" value={budget} onChange={setBudget} min={5} max={100} color="#8f7cf0" />
              <Switch label="Project updates" description="Email me each week" checked={alerts} onChange={setAlerts} color="#8f7cf0" />
              <Checkbox label="Send me an NDA first" checked={nda} onChange={setNda} color="#8f7cf0" />
            </div>
          </Stage>

          <Stage name="GlassSelect" verb="Stretch" rows tall>
            <GlassSelect label="Service" placeholder="Choose a service" options={SERVICES} value={service} onValueChange={setService} />
          </Stage>

          <Stage name="GlassDropdownMenu · GlassPopover · GlassMenu" verb="Open · Unfold · Grow" rows tall>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassDropdownMenu over="center">
                <GlassDropdownMenuTrigger>Project</GlassDropdownMenuTrigger>
                <GlassDropdownMenuContent>
                  <GlassDropdownMenuItem onSelect={() => toast("Renamed")}>Rename</GlassDropdownMenuItem>
                  <GlassDropdownMenuItem onSelect={() => toast("Duplicated")}>Duplicate</GlassDropdownMenuItem>
                  <GlassDropdownMenuSeparator />
                  <GlassDropdownMenuItem destructive onSelect={() => toast("Archived")}>Archive</GlassDropdownMenuItem>
                </GlassDropdownMenuContent>
              </GlassDropdownMenu>

              <GlassPopover>
                <GlassPopoverTrigger>Call me back</GlassPopoverTrigger>
                <GlassPopoverContent>
                  <GlassPopoverTitle>When suits you?</GlassPopoverTitle>
                  <GlassPopoverClose onClick={() => toast.success("We'll call this afternoon")}>This afternoon</GlassPopoverClose>
                  <GlassPopoverClose onClick={() => toast.success("We'll call tomorrow")}>Tomorrow morning</GlassPopoverClose>
                </GlassPopoverContent>
              </GlassPopover>

              <GlassMenu>
                <GlassMenuTrigger aria-label="More" className="w-12 px-0"><Ellipsis /></GlassMenuTrigger>
                <GlassMenuContent align="end">
                  <GlassMenuItem onSelect={() => toast("Saved")}>Save brief</GlassMenuItem>
                  <GlassMenuItem onSelect={() => toast("Link copied")}>Share</GlassMenuItem>
                  <GlassMenuSeparator />
                  <GlassMenuItem destructive onSelect={() => toast("Deleted")}>Delete</GlassMenuItem>
                </GlassMenuContent>
              </GlassMenu>
            </div>
          </Stage>

          <Stage name="GlassSearch" verb="Find" rows tall wide>
            <GlassSearch
              label="Search"
              placeholder="Search Plivix"
              className="w-full max-w-md"
              onAction={(item) => toast(item.label)}
              layers={[
                {
                  value: "products",
                  label: "Products",
                  icon: <Boxes />,
                  items: [
                    { value: "erp", label: "Plivix ERP" },
                    { value: "pos", label: "Plivix POS" },
                    { value: "hr", label: "Plivix HR" },
                    { value: "store", label: "Plivix Store" },
                  ],
                },
                {
                  value: "services",
                  label: "Services",
                  icon: <Rocket />,
                  items: SERVICES,
                },
                {
                  value: "pages",
                  label: "Pages",
                  icon: <FileText />,
                  items: [
                    { value: "about", label: "About" },
                    { value: "contact", label: "Contact" },
                  ],
                },
                {
                  value: "team",
                  label: "Team",
                  icon: <Users />,
                  items: [{ value: "founder", label: "Obaid Ur Rahman Zia", description: "Founder" }],
                },
              ]}
            />
          </Stage>

          <Stage name="GlassInput" verb="Type" rows>
            <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(e) => { e.preventDefault(); toast.success("Subscribed"); }}>
              <Field name="email">
                <FieldLabel className="mb-2 block text-sm">Email</FieldLabel>
                <GlassInput type="email" required autoComplete="email" placeholder="you@company.co.uk" clearLabel="Clear email" />
                <GlassInputError match="valueMissing">Enter your email address.</GlassInputError>
                <GlassInputError match="typeMismatch">Enter a valid email address.</GlassInputError>
              </Field>
              <GlassButton type="submit" material="tinted" className="self-start bg-[#d4cbff] text-[#140f30]">
                Subscribe
              </GlassButton>
            </form>
          </Stage>

          <Stage name="GlassDialog · GlassToaster" verb="Rise · Arrive" rows>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <GlassDialog>
                <GlassDialogTrigger>Cancel project</GlassDialogTrigger>
                <GlassDialogContent>
                  <GlassDialogTitle>Cancel this project?</GlassDialogTitle>
                  <GlassDialogDescription>The team stops work today. You keep everything built so far.</GlassDialogDescription>
                  <GlassDialogFooter>
                    <GlassDialogClose>Keep Going</GlassDialogClose>
                    <GlassDialogClose variant="solid" className="bg-[#6d5bd0]!" onClick={() => toast("Project cancelled")}>Cancel Project</GlassDialogClose>
                  </GlassDialogFooter>
                </GlassDialogContent>
              </GlassDialog>
              <GlassButton icon={<Bell />} iconPosition="start" onClick={() => toast("New enquiry", { description: "From a client in Manchester", action: { label: "Open" } })}>
                Notify
              </GlassButton>
            </div>
          </Stage>

          <Stage name="GlassAccordion" verb="Expand" rows tall>
            <GlassAccordion className="flex h-[24rem] items-center gap-4 px-2">
              <div className="flex flex-col gap-5">
                <GlassAccordionPrevious aria-label="Previous step" />
                <GlassAccordionNext aria-label="Next step" />
              </div>
              <GlassAccordionList aria-label="How we work">
                {STEPS.map((step) => (
                  <GlassAccordionItem key={step.value} value={step.value}>
                    <GlassAccordionTrigger>{step.title}</GlassAccordionTrigger>
                    <GlassAccordionContent>
                      <p><span className="font-medium">{step.title}.</span> {step.text}</p>
                    </GlassAccordionContent>
                  </GlassAccordionItem>
                ))}
              </GlassAccordionList>
              <GlassAccordionClose aria-label="Close" className="absolute end-4 top-4" />
            </GlassAccordion>
          </Stage>

          <Stage name="GlassDateReel" verb="Spin" tall>
            <GlassDateReel aria-label="Book a call" mode="datetime" minuteStep={15} />
          </Stage>
        </div>

        <p className="mt-12 text-sm text-white/40">
          Page sweep (Turn) plays on success of the “Send enquiry” button above.
        </p>
      </div>
    </div>
  );
}
