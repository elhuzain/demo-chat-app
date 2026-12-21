import type { Profile } from "@/lib/chat";
import { AvatarStack } from "./list/avatar-stack";

type ThreadSummaryProps = {
  participants: Profile[];
  replies: number;
  lastReply: string;
  onOpen?: () => void;
};

export function ThreadSummary({
  participants,
  replies,
  lastReply,
  onOpen,
}: ThreadSummaryProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="inline-flex h-9 max-w-full cursor-pointer items-center gap-2 rounded-sm border border-line bg-paper px-1.5 pr-2 text-caption transition-colors hover:border-line-strong"
    >
      <AvatarStack members={participants} />
      <span className="font-medium whitespace-nowrap">
        {replies} {replies === 1 ? "reply" : "replies"}
      </span>
      <span className="truncate text-xs text-ink-muted">
        Last reply {lastReply}
      </span>
    </button>
  );
}
