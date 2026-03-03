import type { ComponentPropsWithoutRef } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Tag from "@/components/Tag";
import Callout from "@/components/Callout";
import ScoreBar from "@/components/ScoreBar";
import StatStrip from "@/components/StatStrip";
import TableOfContents from "@/components/TableOfContents";
import Module from "@/components/Module";
import Grid from "@/components/Grid";
import Card from "@/components/Card";
import FlowStep from "@/components/FlowStep";
import { getTeardown, getTeardownsByCategory } from "@/lib/teardowns";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface WalletTeardownPageProps {
  params: {
    slug: string;
  };
}

interface TocHeading {
  id: string;
  title: string;
  number: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function extractTocFromMdx(content: string): TocHeading[] {
  const headingRegex = /^##\s+(.+)$/gm;
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();
  let match: RegExpExecArray | null = headingRegex.exec(content);

  while (match) {
    const title = match[1].trim();
    const baseId = slugify(title);
    const usage = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, usage + 1);
    const id = usage > 0 ? `${baseId}-${usage + 1}` : baseId;
    headings.push({
      id,
      title,
      number: String(headings.length + 1).padStart(2, "0"),
    });
    match = headingRegex.exec(content);
  }

  return headings;
}

function formatDate(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) {
    return "Unknown";
  }
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(parsed));
}

function getVerdict(score: number): string {
  if (score >= 85) {
    return "A category-leading product with clear UX intent and consistently strong execution across critical journeys.";
  }
  if (score >= 70) {
    return "A strong product with meaningful strengths, but still carrying notable usability and structure gaps.";
  }
  if (score >= 55) {
    return "Promising foundations with uneven execution; key interaction flows need substantial refinement.";
  }
  return "Early-stage quality with substantial product and UX debt across core journeys.";
}

function getLiveStatsFromMeta(scores: Record<string, number>) {
  const entries = Object.entries(scores).slice(0, 4);
  const fallback = [
    { label: "Coverage", value: "10 modules" },
    { label: "Audit depth", value: "40 screens" },
    { label: "Comparisons", value: "6 peers" },
    { label: "Score dimensions", value: "10 axes" },
  ];

  if (entries.length === 0) {
    return fallback;
  }

  const derived = entries.map(([label, value]) => ({
    label,
    value: `${Math.round(value)}`,
  }));

  while (derived.length < 4) {
    derived.push(fallback[derived.length]);
  }

  return derived;
}

export function generateStaticParams() {
  return getTeardownsByCategory("wallets").map((teardown) => ({
    slug: teardown.slug,
  }));
}

export function generateMetadata({ params }: WalletTeardownPageProps): Metadata {
  let teardown: ReturnType<typeof getTeardown> | null = null;

  try {
    teardown = getTeardown("wallets", params.slug);
  } catch {
    teardown = null;
  }

  if (!teardown) {
    return {
      title: "Teardown Not Found",
      description: "Requested teardown was not found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { meta } = teardown;
  const title = `${meta.appName} Teardown — ${Math.round(meta.overallScore)}/100`;
  const ogImage = `${SITE_URL}/og?appName=${encodeURIComponent(meta.appName)}&score=${encodeURIComponent(
    `${Math.round(meta.overallScore)}/100`,
  )}&tags=${encodeURIComponent(meta.tags.join(","))}`;
  const url = `${SITE_URL}/wallets/${meta.slug}`;

  return {
    title,
    description: meta.summary,
    openGraph: {
      title,
      description: meta.summary,
      type: "article",
      url,
      siteName: SITE_NAME,
      publishedTime: meta.dateAnalysed,
      tags: meta.tags,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${meta.appName} teardown scorecard`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.summary,
      images: [ogImage],
    },
  };
}

export default function WalletTeardownPage({ params }: WalletTeardownPageProps) {
  let teardown: ReturnType<typeof getTeardown> | null = null;

  try {
    teardown = getTeardown("wallets", params.slug);
  } catch {
    teardown = null;
  }

  if (!teardown) {
    notFound();
  }

  const { meta, content } = teardown;
  const toc = extractTocFromMdx(content);
  const statStrip = getLiveStatsFromMeta(meta.scores);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${meta.appName} Teardown — ${Math.round(meta.overallScore)}/100`,
    description: meta.summary,
    datePublished: meta.dateAnalysed,
    dateModified: meta.dateAnalysed,
    author: {
      "@type": "Organization",
      name: "Product Teardowns",
    },
    publisher: {
      "@type": "Organization",
      name: "Product Teardowns",
    },
    mainEntityOfPage: `${SITE_URL}/wallets/${meta.slug}`,
  };
  const metaRows = [
    { label: "App", value: meta.appName || "Unknown" },
    { label: "URL", value: meta.appUrl || "N/A" },
    { label: "Date", value: formatDate(meta.dateAnalysed) },
    { label: "Category", value: "Wallets & Super Apps" },
    { label: "Chain", value: meta.chain || "Unknown" },
    { label: "Sections", value: String(toc.length) },
  ];

  let h2Index = 0;
  const mdxComponents = {
    h2: ({ children, ...props }: ComponentPropsWithoutRef<"h2">) => {
      const heading = toc[h2Index];
      h2Index += 1;
      const fallbackTitle = typeof children === "string" ? children : `Section ${h2Index}`;
      const id = heading?.id ?? slugify(fallbackTitle);
      const number = heading?.number ?? String(h2Index).padStart(2, "0");
      const title = heading?.title ?? fallbackTitle;

      return (
        <h2 id={id} className="mt-14 scroll-mt-24" {...props}>
          <span className="mb-3 flex items-center gap-4">
            <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-amber">{number}</span>
            <span className="h-px flex-1 bg-border" />
          </span>
          <span className="font-[var(--font-display)] text-[38px] leading-tight text-parchment">{title}</span>
        </h2>
      );
    },
    p: ({ children, ...props }: ComponentPropsWithoutRef<"p">) => (
      <p className="mt-5 text-[14px] leading-[1.75] text-muted" {...props}>
        {children}
      </p>
    ),
    strong: ({ children, ...props }: ComponentPropsWithoutRef<"strong">) => (
      <strong className="font-semibold text-parchment" {...props}>
        {children}
      </strong>
    ),
    table: ({ children, ...props }: ComponentPropsWithoutRef<"table">) => (
      <div className="my-8 overflow-x-auto rounded-2xl border border-border">
        <table className="min-w-full border-collapse text-sm" {...props}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children, ...props }: ComponentPropsWithoutRef<"thead">) => (
      <thead className="bg-bg3 text-parchment" {...props}>
        {children}
      </thead>
    ),
    th: ({ children, ...props }: ComponentPropsWithoutRef<"th">) => (
      <th className="border-b border-border px-4 py-3 text-left font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted" {...props}>
        {children}
      </th>
    ),
    td: ({ children, ...props }: ComponentPropsWithoutRef<"td">) => (
      <td className="border-b border-border px-4 py-3 text-muted" {...props}>
        {children}
      </td>
    ),
    tr: ({ children, ...props }: ComponentPropsWithoutRef<"tr">) => (
      <tr className="transition hover:bg-bg3/60" {...props}>
        {children}
      </tr>
    ),
    ul: ({ children, ...props }: ComponentPropsWithoutRef<"ul">) => (
      <ul className="my-6 space-y-2" {...props}>
        {children}
      </ul>
    ),
    li: ({ children, ...props }: ComponentPropsWithoutRef<"li">) => (
      <li className="flex gap-3 text-[14px] leading-[1.75] text-muted" {...props}>
        <span className="mt-[11px] h-[5px] w-[5px] rounded-full bg-amber" />
        <span className="flex-1">{children}</span>
      </li>
    ),
    Callout,
    Module,
    ScoreBar,
    Grid,
    Card,
    FlowStep,
  };

  return (
    <div className="pb-24">
      <section
        className="relative overflow-hidden bg-bg"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 700px 500px at 90% -10%, rgba(232,160,48,0.10) 0%, transparent 65%)",
        }}
      >
        <div className="amber-pulse-glow pointer-events-none absolute -right-24 -top-28 h-[460px] w-[520px] rounded-full bg-[radial-gradient(ellipse,rgba(232,160,48,0.22)_0%,rgba(232,160,48,0)_70%)]" />
        <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-6 pb-12 pt-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Link
              href="/wallets"
              className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
            >
              &#8592; Wallets &amp; Super Apps
            </Link>

            <div className="mt-6 flex flex-wrap gap-2">
              <Tag label="Wallets" variant="amber" />
              {meta.tags.slice(0, 4).map((tag) => (
                <Tag key={tag} label={tag} variant="grey" />
              ))}
            </div>

            <h1 className="mt-7 font-[var(--font-display)] text-[clamp(3rem,9vw,4.5rem)] leading-[1] tracking-[-0.03em] text-parchment">
              <span className="italic text-amber">{meta.appName || meta.title}</span>
              <br />
              App Teardown
            </h1>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-muted">{meta.summary}</p>
          </div>

          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-border bg-bg2 p-5">
              <div className="space-y-3">
                {metaRows.map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-3 border-b border-border pb-3">
                    <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">{row.label}</p>
                    {row.label === "URL" && meta.appUrl ? (
                      <a
                        href={meta.appUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="max-w-[65%] truncate text-right text-sm text-muted transition-colors hover:text-amber"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <p className="max-w-[65%] text-right text-sm text-muted">{row.value}</p>
                    )}
                  </div>
                ))}
                <div className="flex items-end justify-between pt-1">
                  <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Overall score</p>
                  <p className="font-[var(--font-display)] text-3xl text-amber">{Math.round(meta.overallScore)}</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pt-6">
        <StatStrip stats={statStrip} />
      </section>

      <section className="mx-auto mt-14 grid w-full max-w-6xl gap-10 px-6 md:grid-cols-[220px_minmax(0,1fr)]">
        <TableOfContents items={toc} />
        <article className="min-w-0">
          <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
          <MDXRemote source={content} components={mdxComponents} />

          <div
            className="mt-16 rounded-3xl border border-border bg-bg2 p-8"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 500px 280px at 92% -10%, rgba(232,160,48,0.10) 0%, transparent 70%)",
            }}
          >
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">Final Scorecard</p>
            <div className="mt-3 flex items-end gap-2">
              <span className="font-[var(--font-display)] text-[96px] leading-none text-amber">{Math.round(meta.overallScore)}</span>
              <span className="mb-3 font-[var(--font-display)] text-[40px] leading-none text-faint">/100</span>
            </div>

            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{getVerdict(meta.overallScore)}</p>

            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 xl:grid-cols-4">
              <div>
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Biggest Win</p>
                <p className="mt-2 text-sm text-parchment">{meta.topStrength || "Clear product strengths surfaced in key flows."}</p>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Biggest Gap</p>
                <p className="mt-2 text-sm text-parchment">{meta.biggestGap || "Core UX friction remains in critical decision points."}</p>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Quick Win</p>
                <p className="mt-2 text-sm text-parchment">{meta.quickWin || "A practical improvement that can ship quickly."}</p>
              </div>
              <div>
                <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">Strategic Bet</p>
                <p className="mt-2 text-sm text-parchment">{meta.strategicBet || "A long-term product bet with compounding upside."}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <Link
                href="/wallets"
                className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-amber"
              >
                &#8592; Back to Wallets &amp; Super Apps
              </Link>
              <a
                href={meta.appUrl || "#"}
                target="_blank"
                rel="noreferrer"
                className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-amber transition-opacity hover:opacity-80"
              >
                Visit app &#8599;
              </a>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
