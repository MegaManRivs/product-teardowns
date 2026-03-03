import type { ReactNode } from "react";

interface CalloutProps {
  type: "warn" | "danger" | "info" | "good";
  children: ReactNode;
}

const toneStyles: Record<CalloutProps["type"], { borderColor: string; backgroundColor: string }> = {
  warn: {
    borderColor: "#e8a030",
    backgroundColor: "rgba(232,160,48,0.06)",
  },
  danger: {
    borderColor: "#e05c5c",
    backgroundColor: "rgba(224,92,92,0.05)",
  },
  info: {
    borderColor: "#5b8dee",
    backgroundColor: "rgba(91,141,238,0.05)",
  },
  good: {
    borderColor: "#4caf6e",
    backgroundColor: "rgba(76,175,110,0.05)",
  },
};

export default function Callout({ type, children }: CalloutProps) {
  return (
    <aside className="rounded-xl border border-border2 border-l-[3px] p-4" style={toneStyles[type]}>
      <div className="text-[13px] leading-relaxed text-muted [&_strong]:text-parchment">{children}</div>
    </aside>
  );
}
