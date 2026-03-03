interface FlowStepProps {
  steps?: string[];
}

export default function FlowStep({ steps }: FlowStepProps) {
  const safeSteps = Array.isArray(steps) ? steps : [];

  return (
    <div className="rounded-2xl border border-border bg-bg2 p-4">
      <div className="flex flex-wrap items-center gap-2">
        {safeSteps.map((step, index) => (
          <div key={`${step}-${index}`} className="flex items-center gap-2">
            <div className="rounded-full border border-border2 bg-bg3 px-3 py-1.5">
              <p className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.12em] text-muted">{step}</p>
            </div>
            {index < safeSteps.length - 1 ? <span className="text-faint">&#8594;</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
