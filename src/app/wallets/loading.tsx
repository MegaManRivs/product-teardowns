function SkeletonCard() {
  return (
    <article className="skeleton-pulse rounded-[24px] border border-border bg-bg2 p-7">
      <div className="flex items-start justify-between">
        <div className="h-[52px] w-[52px] rounded-xl bg-bg3" />
        <div className="h-10 w-16 rounded bg-bg3" />
      </div>
      <div className="mt-6 flex gap-2">
        <div className="h-5 w-20 rounded-full bg-bg3" />
        <div className="h-5 w-16 rounded-full bg-bg3" />
      </div>
      <div className="mt-5 h-8 w-3/4 rounded bg-bg3" />
      <div className="mt-3 h-4 w-full rounded bg-bg3" />
      <div className="mt-2 h-4 w-11/12 rounded bg-bg3" />
      <div className="mt-6 space-y-3">
        <div className="h-4 w-full rounded bg-bg3" />
        <div className="h-4 w-full rounded bg-bg3" />
        <div className="h-4 w-full rounded bg-bg3" />
      </div>
      <div className="mt-7 h-4 w-full rounded bg-bg3" />
    </article>
  );
}

export default function WalletsLoading() {
  return (
    <div className="pb-24">
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-10">
          <div className="skeleton-pulse h-4 w-32 rounded bg-bg3" />
          <div className="skeleton-pulse mt-7 h-[72px] w-[72px] rounded-2xl bg-bg3" />
          <div className="skeleton-pulse mt-7 h-6 w-44 rounded-full bg-bg3" />
          <div className="skeleton-pulse mt-6 h-14 w-[420px] max-w-full rounded bg-bg3" />
          <div className="skeleton-pulse mt-5 h-5 w-[560px] max-w-full rounded bg-bg3" />
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="skeleton-pulse h-10 w-72 rounded bg-bg3" />
          <div className="skeleton-pulse mt-8 h-56 rounded-2xl bg-bg3" />
        </div>
      </section>
      <section>
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="skeleton-pulse h-10 w-72 rounded bg-bg3" />
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </section>
    </div>
  );
}
