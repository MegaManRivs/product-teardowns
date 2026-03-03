import type { ReactNode } from "react";
import Tag from "@/components/Tag";
import ScoreBar from "@/components/ScoreBar";

interface ModuleProps {
  name: string;
  score: number;
  tag?: string;
  children?: ReactNode;
}

export default function Module({ name, score, tag, children }: ModuleProps) {
  return (
    <details className="group rounded-2xl border border-border bg-bg2 p-4 open:border-border2">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
        <div>
          <p className="font-[var(--font-display)] text-xl text-parchment">{name}</p>
          {tag ? (
            <div className="mt-2">
              <Tag label={tag} variant="amber" />
            </div>
          ) : null}
        </div>
        <p className="font-[var(--font-display)] text-3xl text-amber">{Math.round(score)}</p>
      </summary>
      <div className="mt-4 space-y-4 border-t border-border pt-4 text-sm text-muted">
        <ScoreBar label="Module score" score={score} color="amber" />
        {children ? <div className="leading-relaxed">{children}</div> : null}
      </div>
    </details>
  );
}
