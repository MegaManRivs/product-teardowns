"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import clsx from "clsx";

const HERO_STATS = [
  { value: "1", label: "Published" },
  { value: "1", label: "Categories" },
  { value: "10", label: "Dimensions scored" },
  { value: "~40", label: "Screens analysed" },
];

const ABOUT_COLUMNS = [
  {
    id: "01",
    title: "Systematic teardowns",
    body: "Every teardown follows the same framework: IA audit, module deep-dives, onboarding flow, design system review, competitive benchmarking, and a scored scorecard across 10 dimensions.",
  },
  {
    id: "02",
    title: "First-hand exploration",
    body: "We explore every screen — authenticated and anonymous states, edge cases, broken flows, and hidden gems. Nothing is copy-pasted from press releases.",
  },
  {
    id: "03",
    title: "Raise the bar",
    body: "Crypto UX is still catching up. By naming what's excellent and what's broken, we push teams to do better — and give everyone a reference point to build from.",
  },
];

const CATEGORY_CARDS = [
  {
    title: "Wallets & Super Apps",
    description: "Account architecture, transaction UX, custody clarity, safety rails, and power-user workflows.",
    icon: "👛",
    count: "1 teardown",
    href: "/wallets",
    active: true,
  },
  {
    title: "DEXes",
    description: "Liquidity systems, routing depth, and execution confidence under market stress.",
    icon: "📈",
    count: "0 teardowns",
    href: "#",
    active: false,
  },
  {
    title: "Lending",
    description: "Collateral quality, liquidation design, and borrower risk communication at every step.",
    icon: "🏦",
    count: "0 teardowns",
    href: "#",
    active: false,
  },
  {
    title: "Governance",
    description: "Voting UX, proposal readability, and operational transparency across governance surfaces.",
    icon: "🗳️",
    count: "0 teardowns",
    href: "#",
    active: false,
  },
  {
    title: "NFTs",
    description: "Discovery patterns, creator economics, and market trust signals from mint to resale.",
    icon: "🖼️",
    count: "0 teardowns",
    href: "#",
    active: false,
  },
  {
    title: "L1 Portals",
    description: "Onboarding pathways, transaction education, and trust architecture for first-time users.",
    icon: "🌉",
    count: "0 teardowns",
    href: "#",
    active: false,
  },
];

const METHODOLOGY_STEPS = [
  {
    title: "IA Mapping",
    body: "We map the product's information architecture and navigation model before touching visual details.",
    icon: "🧭",
  },
  {
    title: "Module Deep-Dives",
    body: "Core modules are isolated and reviewed for clarity, utility, and execution quality under real tasks.",
    icon: "🧩",
  },
  {
    title: "Onboarding Audit",
    body: "First-run journeys are tested for trust, cognitive load, and conversion to meaningful activation.",
    icon: "🚪",
  },
  {
    title: "Competitive Benchmarking",
    body: "Each product is compared against category leaders to ground judgments in market context.",
    icon: "📊",
  },
  {
    title: "Design System Review",
    body: "We inspect typography, spacing, component consistency, and interaction patterns across screens.",
    icon: "🧱",
  },
  {
    title: "10-Dimension Scorecard",
    body: "Every teardown ends with a weighted scorecard that captures strengths, gaps, and strategic upside.",
    icon: "🎯",
  },
];

const heroContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0 },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export default function HomePage() {
  return (
    <div>
      <section
        className="hero-texture min-h-[90vh] overflow-hidden bg-bg pt-[60px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 900px 400px at 50% -10%, rgba(232,160,48,0.08) 0%, transparent 70%), repeating-linear-gradient(to bottom, rgba(242,240,235,0.3) 0px, rgba(242,240,235,0.3) 1px, transparent 1px, transparent 80px)",
        }}
      >
        <motion.div
          className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 py-16"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-[760px]">
            <motion.div variants={heroItemVariants} className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-amber" />
              <span className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-amber">
                Independent Product Research
              </span>
            </motion.div>

            <motion.h1
              variants={heroItemVariants}
              className="font-[var(--font-display)] text-[clamp(3.5rem,9vw,5rem)] leading-[1] tracking-[-0.03em] text-parchment"
            >
              Inside the products
              <br />
              that shape
              <br />
              <span className="italic text-amber">crypto.</span>
            </motion.h1>

            <motion.p variants={heroItemVariants} className="mt-8 max-w-[560px] text-[17px] leading-relaxed text-muted">
              Product Teardowns publishes deep, independent analyses of crypto products from IA through interaction
              quality, so teams can see exactly what works, what breaks, and what should be built next.
            </motion.p>
          </div>

          <motion.div variants={heroItemVariants} className="mt-16 border-t border-border pt-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-[var(--font-display)] text-4xl leading-none text-amber">{stat.value}</p>
                  <p className="mt-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="border-y border-border py-[60px]">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-3 md:gap-0">
          {ABOUT_COLUMNS.map((column, index) => (
            <article key={column.id} className={clsx("space-y-4 md:px-8", index !== 0 && "md:border-l md:border-border")}>
              <p className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.14em] text-amber">{column.id}</p>
              <h3 className="font-[var(--font-display)] text-[22px] text-parchment">{column.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{column.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="categories" className="py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-amber">Browse by category</p>
          <h2 className="mt-3 font-[var(--font-display)] text-[40px] text-parchment">Product types</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {CATEGORY_CARDS.map((category) => {
              const cardClass = clsx(
                "group rounded-[24px] border p-7 transition",
                category.active
                  ? "border-[rgba(232,160,48,0.4)] bg-[rgba(232,160,48,0.06)] shadow-[0_0_0_1px_rgba(232,160,48,0.18),0_24px_60px_rgba(232,160,48,0.06)] hover:-translate-y-[3px] hover:border-amber"
                  : "pointer-events-none border-border bg-bg2 opacity-65",
              );

              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-bg3 text-xl">{category.icon}</span>
                    {!category.active ? (
                      <span className="rounded-full border border-border2 px-2 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-faint">
                        Coming soon
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-6 font-[var(--font-display)] text-[22px] text-parchment">{category.title}</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-muted">{category.description}</p>
                  <div className="mt-8 flex items-center justify-between border-t border-border pt-4 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-muted">
                    <span>{category.count}</span>
                    <span
                      className={clsx(
                        "transition-transform duration-200",
                        category.active ? "text-amber group-hover:translate-x-1" : "text-faint",
                      )}
                    >
                      &#8594;
                    </span>
                  </div>
                </>
              );

              return category.active ? (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <Link href={category.href} className={cardClass}>
                    {cardContent}
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                >
                  <div className={cardClass}>{cardContent}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="teardowns" className="pb-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-amber">Published analyses</p>
          <h2 className="mt-3 font-[var(--font-display)] text-[40px] text-parchment">Teardowns</h2>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <Link
              href="/wallets/initia"
              className="mt-10 flex items-stretch gap-6 rounded-2xl border border-border bg-bg2 p-6 transition hover:border-border2 md:items-center md:gap-10"
            >
              <p className="font-[var(--font-display)] text-7xl italic leading-none text-[rgba(242,240,235,0.14)]">01</p>

              <div className="flex-1">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-border2 px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">
                    Wallets
                  </span>
                  <span className="rounded-full border border-border2 px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">
                    Cosmos
                  </span>
                </div>
                <h3 className="mt-3 font-[var(--font-display)] text-3xl text-parchment">Initia Wallet</h3>
                <p className="mt-2 text-sm text-muted">
                  A teardown of onboarding architecture, transaction ergonomics, and information hierarchy under daily use.
                </p>
              </div>

              <div className="self-start text-right md:self-center">
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Score</p>
                <p className="mt-1 font-[var(--font-display)] text-4xl text-amber">78</p>
              </div>
            </Link>
          </motion.div>

          <div className="mt-6 rounded-2xl border border-dashed border-border2 px-5 py-4 text-sm text-muted">
            More coming. Next up: Osmosis, Uniswap v4, and more.
          </div>
        </div>
      </section>

      <section id="methodology" className="border-t border-border py-24">
        <div className="mx-auto w-full max-w-6xl px-6">
          <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-amber">How we evaluate</p>
          <h2 className="mt-3 font-[var(--font-display)] text-[40px] text-parchment">Methodology</h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {METHODOLOGY_STEPS.map((step, index) => (
              <motion.article
                key={step.title}
                className={clsx("rounded-2xl border border-border p-6", index % 2 === 0 ? "bg-bg2" : "bg-bg3")}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <p className="text-3xl">{step.icon}</p>
                <h3 className="mt-4 font-[var(--font-display)] text-2xl text-parchment">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
