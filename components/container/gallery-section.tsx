import type { ReactNode } from "react";

type GallerySectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function GallerySection({
  title,
  description,
  children,
}: GallerySectionProps) {
  return (
    <section className="py-space-l">
      <h2 className="type-h2">{title}</h2>
      <p className="type-body mt-2 mb-space-m max-w-narrow text-ink-soft">
        {description}
      </p>
      {children}
    </section>
  );
}
