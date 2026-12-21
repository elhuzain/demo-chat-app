import type { Channel } from "@/lib/chat";
import { ChannelItem } from "../channel-item";

type ChannelListProps = {
  channels: Channel[];
  activeId?: string;
  onSelect?: (id: string) => void;
};

export function ChannelList({ channels, activeId, onSelect }: ChannelListProps) {
  return (
    <ul className="flex flex-col gap-1">
      {channels.map((channel) => (
        <li key={channel.id}>
          <ChannelItem
            channel={channel}
            active={channel.id === activeId}
            onSelect={() => onSelect?.(channel.id)}
          />
        </li>
      ))}
    </ul>
  );
}
