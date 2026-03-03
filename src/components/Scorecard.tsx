import type { ReactNode } from "react";

interface ScorecardItem {
  label: string;
  value: string;
}

interface ScorecardProps {
  score: number;
  verdict: string;
  items: ScorecardItem[];
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
}

export default function Scorecard({ score, verdict, items, footerLeft, footerRight }: ScorecardProps) {
  return (
    <section
      className="rounded-3xl border border-border bg-bg2 p-8"
      style={{
        backgroundImage: "radial-gradient(ellipse 500px 280px at 92% -10%, rgba(232,160,48,0.10) 0%, transparent 70%)",
      }}
    >
      <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">Final Scorecard</p>
      <div className="mt-3 flex items-end gap-2">
        <span className="font-[var(--font-display)] text-[96px] leading-none text-amber">{Math.round(score)}</span>
        <span className="mb-3 font-[var(--font-display)] text-[40px] leading-none text-faint">/100</span>
      </div>

      <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-muted">{verdict}</p>

      <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2 xl:grid-cols-4">
        {items.slice(0, 4).map((item) => (
          <div key={item.label}>
            <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-faint">{item.label}</p>
            <p className="mt-2 text-sm text-parchment">{item.value}</p>
          </div>
        ))}
      </div>

      {(footerLeft || footerRight) ? (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
          <div>{footerLeft}</div>
          <div>{footerRight}</div>
        </div>
      ) : null}
    </section>
  );
}
