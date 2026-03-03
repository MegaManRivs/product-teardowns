import Link from "next/link";
import type { TeardownMeta } from "@/lib/types";

interface TeardownCardProps {
  teardown: TeardownMeta;
}

const FALLBACK_DIMENSIONS = [
  { label: "UX Clarity", score: 0 },
  { label: "Feature Depth", score: 0 },
  { label: "Execution", score: 0 },
];

function formatDate(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(parsed));
}

function getKeyDimensions(scores: Record<string, number>) {
  const dimensions = Object.entries(scores)
    .slice(0, 3)
    .map(([label, score]) => ({ label, score }));

  if (dimensions.length === 0) {
    return FALLBACK_DIMENSIONS;
  }

  while (dimensions.length < 3) {
    dimensions.push(FALLBACK_DIMENSIONS[dimensions.length]);
  }

  return dimensions;
}

export default function TeardownCard({ teardown }: TeardownCardProps) {
  const keyDimensions = getKeyDimensions(teardown.scores);

  return (
    <Link
      href={`/${teardown.category}/${teardown.slug}`}
      className="group relative block overflow-hidden rounded-[24px] border border-border bg-bg2 p-7 transition duration-200 after:pointer-events-none after:absolute after:-bottom-20 after:-right-14 after:h-48 after:w-48 after:rounded-full after:bg-[radial-gradient(circle,rgba(232,160,48,0.22)_0%,rgba(232,160,48,0.0)_68%)] after:opacity-0 after:transition-opacity after:duration-300 hover:-translate-y-[3px] hover:border-[rgba(232,160,48,0.45)] hover:shadow-[0_0_0_1px_rgba(232,160,48,0.16),0_20px_50px_rgba(232,160,48,0.08)] hover:after:opacity-100"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-xl bg-bg3 text-2xl">
          {teardown.appIcon ?? "🧩"}
        </div>
        <p className="font-[var(--font-display)] text-5xl leading-none text-amber">{Math.round(teardown.overallScore)}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {teardown.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border2 px-2 py-0.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mt-5 font-[var(--font-display)] text-[28px] leading-tight text-parchment">{teardown.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {teardown.summary || "A detailed teardown examining architecture, UX, and strategic product execution."}
      </p>

      <div className="mt-6 space-y-3">
        {keyDimensions.map((dimension) => {
          const normalized = Math.max(0, Math.min(100, dimension.score));
          return (
            <div key={dimension.label}>
              <div className="mb-1 flex items-center justify-between font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">
                <span>{dimension.label}</span>
                <span>{Math.round(normalized)}</span>
              </div>
              <div className="h-[2px] w-full bg-bg3">
                <div className="h-[2px] bg-amber" style={{ width: `${normalized}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-border pt-4">
        <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-faint">
          {formatDate(teardown.dateAnalysed)}
        </p>
        <p className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-amber">Read teardown &#8594;</p>
      </div>
    </Link>
  );
}
