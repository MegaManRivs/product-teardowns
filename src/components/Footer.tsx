import Link from "next/link";
import { getAllTeardowns } from "@/lib/teardowns";

const CATEGORIES = [
  { slug: "wallets", name: "Wallets", href: "/wallets", live: true },
  { slug: "dexes", name: "DEXes", href: "/dexes", live: false },
  { slug: "lending", name: "Lending", href: "/lending", live: false },
  { slug: "governance", name: "Governance", href: "/governance", live: false },
  { slug: "nfts", name: "NFTs", href: "/nfts", live: false },
  { slug: "l1-portals", name: "L1 Portals", href: "/l1-portals", live: false },
];

export default function Footer() {
  const allTeardowns = getAllTeardowns();
  const publishedTeardowns = allTeardowns.filter((teardown) => teardown.status === "published");
  const liveTeardowns = publishedTeardowns.length > 0 ? publishedTeardowns : allTeardowns;

  return (
    <footer className="mt-16 border-t border-border pt-16">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-amber text-base font-[var(--font-display)] italic leading-none text-black">
                T
              </span>
              <span className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.14em] text-muted">
                product <span className="text-amber">teardowns</span>
              </span>
            </Link>
            <p className="max-w-xl text-sm text-muted">
              Deep-dive analyses of the most interesting crypto products. Independent, systematic, opinionated.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="mb-4 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted">Categories</p>
              <ul className="space-y-2">
                {CATEGORIES.map((category) =>
                  category.live ? (
                    <li key={category.slug}>
                      <Link
                        href={category.href}
                        className="font-[var(--font-body)] text-sm text-muted transition-colors hover:text-amber"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ) : (
                    <li key={category.slug} className="font-[var(--font-body)] text-sm text-faint">
                      {category.name} <span className="font-[var(--font-mono)] text-[10px] uppercase">coming soon</span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div>
              <p className="mb-4 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] text-muted">Published</p>
              <ul className="space-y-2">
                {liveTeardowns.slice(0, 6).map((teardown) => (
                  <li key={`${teardown.category}-${teardown.slug}`}>
                    <Link
                      href={`/${teardown.category}/${teardown.slug}`}
                      className="flex items-center justify-between gap-3 font-[var(--font-body)] text-sm text-muted transition-colors hover:text-amber"
                    >
                      <span>{teardown.title}</span>
                      <span className="font-[var(--font-mono)] text-[11px]">{teardown.overallScore}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[var(--font-mono)]">© {new Date().getFullYear()} Product Teardowns.</p>
          <p className="font-[var(--font-body)]">Built with obsessive attention to detail.</p>
        </div>
      </div>
    </footer>
  );
}
