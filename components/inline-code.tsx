import type { ReactNode } from "react";

export function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-[6px] bg-frame px-1.5 py-0.5 font-mono text-[14px]">
      {children}
    </code>
  );
}
