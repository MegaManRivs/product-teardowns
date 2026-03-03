"use client";

import Link from "next/link";
import clsx from "clsx";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface TocItem {
  id: string;
  title: string;
  number: string;
}

interface TableOfContentsProps {
  items: TocItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.25 });

  useEffect(() => {
    if (items.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0.1, 0.4, 0.75],
      },
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="relative sticky top-24 hidden md:block">
      <div className="absolute bottom-0 left-0 top-6 w-px bg-border" />
      <motion.div className="absolute left-0 top-6 w-px origin-top bg-amber" style={{ scaleY: progress }} />
      <p className="mb-4 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-muted">Contents</p>
      <ul className="space-y-1.5 pl-3">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={`#${item.id}`}
              className={clsx(
                "flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition",
                activeId === item.id ? "text-amber" : "text-muted hover:bg-bg3 hover:text-parchment",
              )}
            >
              <span className="font-[var(--font-mono)] text-[10px] uppercase tracking-[0.14em]">{item.number}</span>
              <span className="leading-snug">{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
