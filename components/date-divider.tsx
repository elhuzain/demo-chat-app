export function DateDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4">
      <span aria-hidden className="h-px flex-1 bg-line" />
      <h3 className="type-label">{label}</h3>
      <span aria-hidden className="h-px flex-1 bg-line" />
    </div>
  );
}
