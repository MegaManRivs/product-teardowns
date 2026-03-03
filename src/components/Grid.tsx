import type { ReactNode } from "react";
import clsx from "clsx";

interface GridProps {
  cols?: 2 | 3;
  children: ReactNode;
}

export default function Grid({ cols = 2, children }: GridProps) {
  return <div className={clsx("grid gap-4", cols === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>{children}</div>;
}
