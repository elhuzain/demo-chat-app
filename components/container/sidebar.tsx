import type { Channel, Member } from "@/lib/chat";
import { Button } from "../button";
import { ChannelList } from "../list/channel-list";
import { Logo } from "../logo";
import { UserCard } from "../user-card";
import { PanelHeader } from "./panel-header";

type SidebarProps = {
  channels: Channel[];
  activeId?: string;
  user: Member;
  onSelectChannel?: (id: string) => void;
  onNewChannel?: () => void;
  onLeave?: () => void;
};

export function Sidebar({
  channels,
  activeId,
  user,
  onSelectChannel,
  onNewChannel,
  onLeave,
}: SidebarProps) {
  return (
    <div className="flex h-full w-[260px] shrink-0 flex-col border-r border-line bg-paper-raised">
      <PanelHeader className="px-5">
        <Logo />
      </PanelHeader>
      <nav aria-label="Channels" className="flex-1 overflow-y-auto px-3 py-6">
        <h2 className="type-label mb-3 px-3">Channels</h2>
        <ChannelList
          channels={channels}
          activeId={activeId}
          onSelect={onSelectChannel}
        />
        <Button
          variant="text"
          className="mt-3 h-9 px-3"
          onClick={onNewChannel}
        >
          + New channel
        </Button>
      </nav>
      <div className="border-t border-line px-5 py-4">
        <UserCard member={user} onLeave={onLeave} />
      </div>
    </div>
  );
}
