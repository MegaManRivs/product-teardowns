"use client";

import { motion } from "framer-motion";

interface ScoreBarProps {
  label: string;
  score: number;
  color?: "green" | "amber" | "red" | "blue";
}

const colorMap: Record<NonNullable<ScoreBarProps["color"]>, string> = {
  green: "#4caf6e",
  amber: "#e8a030",
  red: "#e05c5c",
  blue: "#5b8dee",
};

function resolveColor(score: number, explicitColor?: ScoreBarProps["color"]) {
  if (explicitColor) {
    return colorMap[explicitColor];
  }
  if (score >= 75) {
    return colorMap.green;
  }
  if (score >= 60) {
    return colorMap.amber;
  }
  return colorMap.red;
}

export default function ScoreBar({ label, score, color }: ScoreBarProps) {
  const normalizedScore = Math.max(0, Math.min(100, score));
  const fillColor = resolveColor(normalizedScore, color);

  return (
    <div className="flex items-center gap-3">
      <span className="w-[120px] truncate font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">{label}</span>
      <div className="h-1 w-[72px] rounded-full bg-bg3">
        <motion.div
          className="h-1 rounded-full"
          style={{ backgroundColor: fillColor }}
          initial={{ width: 0 }}
          whileInView={{ width: `${normalizedScore}%` }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        />
      </div>
      <span className="w-9 text-right font-[var(--font-mono)] text-[11px] text-parchment">{Math.round(normalizedScore)}</span>
    </div>
  );
}
