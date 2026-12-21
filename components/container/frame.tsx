import type { ReactNode } from "react";

type FrameProps = { children: ReactNode; className?: string };

/** The grey mat, with a raised panel inside it. */
export function Frame({ children, className = "" }: FrameProps) {
  return (
    <div className={`rounded-lg bg-frame p-frame-pad ${className}`}>
      <div className="rounded-md bg-paper-raised">{children}</div>
    </div>
  );
}
