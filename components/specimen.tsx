import type { ReactNode } from "react";

type SpecimenProps = { name: string; path: string; children: ReactNode };

/** One row of the component gallery: name on the left, component on the right. */
export function Specimen({ name, path, children }: SpecimenProps) {
  return (
    <div className="grid gap-space-s border-t border-line py-space-m stack:grid-cols-[220px_minmax(0,1fr)] stack:gap-space-m">
      <div>
        <h3 className="type-caption font-medium">{name}</h3>
        <p className="mt-1 font-mono text-xs break-words text-ink-muted">
          {path}
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
