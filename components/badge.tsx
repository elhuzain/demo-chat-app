/** Mention count. The only place, with destructive buttons, that uses danger. */
export function Badge({ count }: { count: number }) {
  return (
    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-pill bg-danger px-1.5 text-xs font-medium text-white">
      {count > 99 ? "99+" : count}
      <span className="sr-only"> unread mentions</span>
    </span>
  );
}
