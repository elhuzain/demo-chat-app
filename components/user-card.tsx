import type { Member } from "@/lib/chat";
import { Avatar } from "./avatar";
import { Button } from "./button";

type UserCardProps = { member: Member; onLeave?: () => void };

export function UserCard({ member, onLeave }: UserCardProps) {
  return (
    <div className="flex items-center gap-3">
      <Avatar icon={member.icon} size="lg" presence={member.presence} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-caption font-medium">{member.name}</p>
        <p className="text-xs text-ink-muted">
          {member.presence === "online" ? "Online" : "Away"}
        </p>
      </div>
      <Button variant="link" onClick={onLeave}>
        Leave
      </Button>
    </div>
  );
}
