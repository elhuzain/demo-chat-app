import type { Presence } from "@/lib/chat";

type PresenceDotProps = { presence: Presence; className?: string };

/** Filled when online, hollow when away. */
export function PresenceDot({ presence, className = "" }: PresenceDotProps) {
  return (
    <span
      role="img"
      aria-label={presence === "online" ? "Online" : "Away"}
      className={`block size-3 rounded-pill border-2 border-paper ${
        presence === "online" ? "bg-ink" : "bg-ink-muted p-0.5"
      } ${className}`}
    >
      {presence === "away" && (
        <span className="block size-full rounded-pill bg-paper" />
      )}
    </span>
  );
}
