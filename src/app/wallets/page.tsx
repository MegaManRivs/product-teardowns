import Link from "next/link";
import { getTeardownsByCategory } from "@/lib/teardowns";
import TeardownCard from "@/components/TeardownCard";

const FRAMEWORK_ITEMS = [
  {
    id: "01",
    title: "Onboarding & First Run",
    description: "Signup flow clarity, initial trust cues, and speed to first meaningful action.",
  },
  {
    id: "02",
    title: "Feature Breadth",
    description: "How complete the wallet is as a daily-use super app across common user needs.",
  },
  {
    id: "03",
    title: "DeFi Primitives",
    description: "Swap, stake, bridge, and yield pathways with focus on safety and execution quality.",
  },
  {
    id: "04",
    title: "Governance UX",
    description: "Proposal visibility, voting flow, and decision context for informed participation.",
  },
  {
    id: "05",
    title: "Identity & Social",
    description: "Profile portability, naming systems, social layers, and trust indicators.",
  },
  {
    id: "06",
    title: "Cross-chain Support",
    description: "Network switching, asset transfer clarity, and multi-chain mental model design.",
  },
  {
    id: "07",
    title: "Mobile Experience",
    description: "Touch ergonomics, latency perception, and reliability under real-world usage.",
  },
  {
    id: "08",
    title: "Design Quality",
    description: "Typography hierarchy, interaction consistency, and visual refinement at system level.",
  },
];

function formatLatestDate(value: string | undefined): string {
  if (!value) {
    return "N/A";
  }

  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(parsed));
}

export default function WalletsPage() {
  const teardowns = getTeardownsByCategory("wallets");
  const published = teardowns.filter((teardown) => teardown.status === "published");
  const visibleTeardowns = published.length > 0 ? published : teardowns;
  const avgScore =
    visibleTeardowns.length > 0
      ? Math.round(visibleTeardowns.reduce((total, teardown) => total + teardown.overallScore, 0) / visibleTeardowns.length)
      : 0;
  const latestDate = formatLatestDate(visibleTeardowns[0]?.dateAnalysed);

  return (
    <div className="pb-24">
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10">
          <Link
            href="/"
            className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
          >
            &#8592; All categories
          </Link>

          <div className="mt-7 inline-flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-border2 bg-bg2 text-4xl">
            👛
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            <span className="rounded-full border border-[rgba(232,160,48,0.35)] bg-[rgba(232,160,48,0.08)] px-3 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-amber">
              Category
            </span>
            <span className="rounded-full border border-border2 px-3 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted">
              {published.length} published
            </span>
          </div>

          <h1 className="mt-6 font-[var(--font-display)] text-[clamp(2.7rem,8vw,4rem)] italic leading-[1] tracking-[-0.03em] text-parchment">
            Wallets &amp; Super Apps
          </h1>
          <p className="mt-5 max-w-3xl text-[17px] leading-relaxed text-muted">
            Deep audits of wallet super apps across onboarding, breadth, chain abstraction, and product quality at the
            module level.
          </p>

          <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <p className="font-[var(--font-display)] text-4xl leading-none text-amber">{published.length}</p>
              <p className="mt-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted">Published count</p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-4xl leading-none text-amber">{avgScore}</p>
              <p className="mt-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted">Avg score</p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-4xl leading-none text-amber">{latestDate}</p>
              <p className="mt-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted">Latest date</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="font-[var(--font-display)] text-[40px] text-parchment">Evaluation framework</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            Wallet super apps are assessed against eight criteria that reflect onboarding quality, depth of capabilities,
            and end-to-end execution for both new and advanced users.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FRAMEWORK_ITEMS.map((item, index) => (
              <article key={item.id} className={`rounded-2xl border border-border p-5 ${index % 2 === 0 ? "bg-bg2" : "bg-bg3"}`}>
                <p className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.14em] text-amber">{item.id}</p>
                <h3 className="mt-3 text-base font-semibold text-parchment">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-6xl px-6">
          <h2 className="font-[var(--font-display)] text-[40px] text-parchment">In this category</h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {visibleTeardowns.map((teardown) => (
              <TeardownCard key={teardown.slug} teardown={teardown} />
            ))}

            <article className="rounded-[24px] border border-dashed border-border2 bg-bg2/40 p-7">
              <div className="flex h-full flex-col justify-between gap-10">
                <div>
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Next teardown</p>
                  <h3 className="mt-4 font-[var(--font-display)] text-[28px] italic text-parchment">Coming soon</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                    The next wallet teardown will land here with full module analysis, scorecard, and strategic commentary.
                  </p>
                </div>
                <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-amber">Stay tuned &#8594;</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
