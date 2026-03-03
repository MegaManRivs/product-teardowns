"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";

const NAV_LINKS = [
  { href: "/#categories", label: "Categories" },
  { href: "/#teardowns", label: "Teardowns" },
  { href: "/#methodology", label: "Methodology" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    const onHashChange = () => setActiveHash(window.location.hash);

    onScroll();
    onHashChange();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname, activeHash]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-[60px] border-b border-border bg-[rgba(13,13,13,0.92)] backdrop-blur-[16px]">
        <div className="relative mx-auto flex h-full w-full max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-amber text-base font-[var(--font-display)] italic leading-none text-black">
              T
            </span>
            <span className="font-[var(--font-mono)] text-[12px] uppercase tracking-[0.14em] text-parchment">
              product <span className="text-amber">teardowns</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const [, hash = ""] = link.href.split("#");
              const isActive = pathname === "/" && activeHash === `#${hash}`;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "font-[var(--font-mono)] text-[11px] uppercase tracking-[0.14em] transition-colors",
                    isActive ? "text-amber" : "text-muted hover:text-amber",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <Link
              href="/wallets/initia"
              className="inline-flex items-center rounded-[8px] bg-amber px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-black transition duration-200 hover:scale-[1.02] hover:opacity-90"
            >
              Latest: Initia &#8594;
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded border border-border2 text-muted transition hover:text-amber md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="font-[var(--font-mono)] text-xs uppercase">{isMenuOpen ? "X" : "Menu"}</span>
          </button>

          <div
            className={clsx(
              "pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[rgba(232,160,48,0.3)] transition-opacity",
              isScrolled ? "opacity-100" : "opacity-0",
            )}
          />
        </div>
      </header>

      <div className="h-[60px]" />

      {isMenuOpen ? (
        <div className="fixed inset-0 z-40 bg-bg px-6 pt-24 md:hidden">
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[var(--font-mono)] text-sm uppercase tracking-[0.16em] text-muted transition-colors hover:text-amber"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/wallets/initia"
              className="mt-2 inline-flex w-fit items-center rounded-[8px] bg-amber px-4 py-2 font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-black"
            >
              Latest: Initia &#8594;
            </Link>
          </nav>
        </div>
      ) : null}
    </>
  );
}
