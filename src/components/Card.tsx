import type { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  accent?: "green" | "red" | "amber" | "blue";
  children: ReactNode;
}

const accentMap: Record<NonNullable<CardProps["accent"]>, string> = {
  green: "before:bg-emerald",
  red: "before:bg-crimson",
  amber: "before:bg-amber",
  blue: "before:bg-cobalt",
};

export default function Card({ accent = "amber", children }: CardProps) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-2xl border border-border bg-bg2 p-4 before:absolute before:left-0 before:right-0 before:top-0 before:h-[2px]",
        accentMap[accent],
      )}
    >
      {children}
    </div>
  );
}
