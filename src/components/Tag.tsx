interface TagProps {
  label: string;
  variant: "amber" | "green" | "red" | "blue" | "grey";
}

const variantStyles: Record<TagProps["variant"], { color: string; backgroundColor: string; borderColor: string }> = {
  amber: {
    color: "#e8a030",
    backgroundColor: "rgba(232,160,48,0.12)",
    borderColor: "rgba(232,160,48,0.3)",
  },
  green: {
    color: "#4caf6e",
    backgroundColor: "rgba(76,175,110,0.10)",
    borderColor: "rgba(76,175,110,0.3)",
  },
  red: {
    color: "#e05c5c",
    backgroundColor: "rgba(224,92,92,0.10)",
    borderColor: "rgba(224,92,92,0.3)",
  },
  blue: {
    color: "#5b8dee",
    backgroundColor: "rgba(91,141,238,0.10)",
    borderColor: "rgba(91,141,238,0.3)",
  },
  grey: {
    color: "#5a5853",
    backgroundColor: "rgba(255,255,255,0.04)",
    borderColor: "#2e2e2e",
  },
};

export default function Tag({ label, variant }: TagProps) {
  return (
    <span
      className="inline-flex rounded-full border px-2.5 py-1 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em]"
      style={variantStyles[variant]}
    >
      {label}
    </span>
  );
}
