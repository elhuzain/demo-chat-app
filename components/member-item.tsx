import type { Member } from "@/lib/chat";
import { Avatar } from "./avatar";

export function MemberItem({ member }: { member: Member }) {
  return (
    <div className="flex items-center gap-3 text-caption">
      <Avatar icon={member.icon} presence={member.presence} />
      <span
        className={`min-w-0 flex-1 truncate ${
          member.presence === "online" ? "text-ink" : "text-ink-soft"
        }`}
      >
        {member.name}
      </span>
      {member.note && (
        <span className="text-xs text-ink-muted">{member.note}</span>
      )}
    </div>
  );
}
