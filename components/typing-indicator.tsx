export function TypingIndicator({ name }: { name: string }) {
  return (
    <p role="status" className="flex items-center gap-2 text-xs text-ink-muted">
      <span aria-hidden className="flex gap-[3px] motion-safe:animate-pulse">
        <span className="size-[5px] rounded-pill bg-ink-muted" />
        <span className="size-[5px] rounded-pill bg-ink-muted" />
        <span className="size-[5px] rounded-pill bg-ink-muted" />
      </span>
      <span>
        <span className="font-medium text-ink">{name}</span> is typing…
      </span>
    </p>
  );
}
