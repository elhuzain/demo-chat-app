import type { Profile } from "@/lib/chat";
import { Avatar } from "../avatar";

export function AvatarStack({ members }: { members: Profile[] }) {
  return (
    <span className="flex -space-x-1">
      {members.map((member) => (
        <span key={member.name} className="flex rounded-[8px] bg-paper p-px">
          <Avatar icon={member.icon} size="sm" />
        </span>
      ))}
    </span>
  );
}
