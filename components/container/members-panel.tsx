import type { Member } from "@/lib/chat";
import { MemberList } from "../list/member-list";
import { PanelHeader } from "./panel-header";

type MembersPanelProps = { channelName: string; members: Member[] };

export function MembersPanel({ channelName, members }: MembersPanelProps) {
  const online = members.filter((m) => m.presence === "online");
  const away = members.filter((m) => m.presence === "away");
  return (
    <aside className="flex h-full w-[300px] shrink-0 flex-col border-l border-line bg-paper">
      <PanelHeader className="px-6">
        <h2 className="type-body truncate font-medium">In #{channelName}</h2>
        <p className="text-caption whitespace-nowrap text-ink-muted">
          {members.length} connected
        </p>
      </PanelHeader>
      <div className="flex flex-1 flex-col gap-7 overflow-y-auto px-6 py-6">
        {online.length > 0 && <MemberList label="Online" members={online} />}
        {away.length > 0 && <MemberList label="Away" members={away} />}
      </div>
    </aside>
  );
}
