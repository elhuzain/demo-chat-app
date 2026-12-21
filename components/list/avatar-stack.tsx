import type { Member } from "@/lib/chat";
import { Avatar } from "../avatar";

export function AvatarStack({ members }: { members: Member[] }) {
  return (
    <span className="flex -space-x-1">
      {members.map((member) => (
        <span key={member.id} className="flex rounded-[8px] bg-paper p-px">
          <Avatar icon={member.icon} size="sm" />
        </span>
      ))}
    </span>
  );
}
