interface StatStripProps {
  stats: Array<{ label: string; value: string }>;
}

export default function StatStrip({ stats }: StatStripProps) {
  return (
    <div className="grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">
      {stats.slice(0, 4).map((stat, index) => (
        <div
          key={stat.label}
          className="px-5 py-6 sm:px-6"
          style={{
            borderLeft: index === 0 ? "none" : "1px solid #242424",
          }}
        >
          <p className="font-[var(--font-display)] text-[36px] leading-none text-amber">{stat.value}</p>
          <p className="mt-2 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em] text-muted">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
