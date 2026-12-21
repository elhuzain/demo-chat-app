import type { ReactNode } from "react";

type PanelHeaderProps = { children: ReactNode; className?: string };

/** The 72px bar at the top of each column, so their hairlines line up. */
export function PanelHeader({ children, className = "" }: PanelHeaderProps) {
  return (
    <header
      className={`flex h-[72px] shrink-0 items-center justify-between gap-4 border-b border-line ${className}`}
    >
      {children}
    </header>
  );
}
