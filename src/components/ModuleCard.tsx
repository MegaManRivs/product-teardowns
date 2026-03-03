import type { ReactNode } from "react";
import Tag from "@/components/Tag";

interface ModuleCardProps {
  name: string;
  emoji: string;
  score: number;
  tag: string;
  tagVariant: "amber" | "green" | "red" | "blue" | "grey";
  children: ReactNode;
}

export default function ModuleCard({ name, emoji, score, tag, tagVariant, children }: ModuleCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border">
      <header className="flex items-center justify-between gap-4 border-b border-border bg-bg3 px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-lg leading-none">{emoji}</span>
          <h3 className="text-[14px] font-semibold text-parchment">{name}</h3>
        </div>
        <div className="flex items-center gap-3">
          <Tag label={tag} variant={tagVariant} />
          <span className="font-[var(--font-mono)] text-[12px] text-parchment">{Math.round(score)}</span>
        </div>
      </header>
      <div className="bg-bg2 p-5">{children}</div>
    </article>
  );
}
