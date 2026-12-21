import type { Channel } from "@/lib/chat";
import { Badge } from "./badge";

type ChannelItemProps = {
  channel: Channel;
  active?: boolean;
  onSelect?: () => void;
};

export function ChannelItem({ channel, active, onSelect }: ChannelItemProps) {
  const strong = active || channel.unread;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={active ? "page" : undefined}
      className={`flex h-9 w-full cursor-pointer items-center gap-2 rounded-sm px-3 text-left text-caption transition-colors hover:bg-frame ${
        active ? "bg-frame" : ""
      } ${strong ? "font-medium text-ink" : "text-ink-soft"}`}
    >
      <span aria-hidden className="font-normal text-ink-muted">
        #
      </span>
      <span className="min-w-0 flex-1 truncate">{channel.name}</span>
      {!!channel.mentions && <Badge count={channel.mentions} />}
    </button>
  );
}
