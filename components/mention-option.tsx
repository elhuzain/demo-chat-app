import type { Member } from "@/lib/chat";
import { Avatar } from "./avatar";

type MentionOptionProps = {
  id?: string;
  member: Member;
  /** Typed so far. The matching start of the name is emphasised. */
  query: string;
  active?: boolean;
  onPick?: () => void;
};

export function MentionOption({
  id,
  member,
  query,
  active = false,
  onPick,
}: MentionOptionProps) {
  return (
    <div
      id={id}
      role="option"
      aria-selected={active}
      // Keep focus in the textarea while picking with the mouse
      onMouseDown={(event) => event.preventDefault()}
      onClick={onPick}
      className={`flex h-11 cursor-pointer items-center gap-3 rounded-sm px-2 text-caption hover:bg-frame ${
        active ? "bg-frame" : ""
      }`}
    >
      <Avatar icon={member.icon} presence={member.presence} />
      <span className="min-w-0 flex-1 truncate">
        <span className="font-medium">{member.name.slice(0, query.length)}</span>
        {member.name.slice(query.length)}
      </span>
      <span className="text-xs text-ink-muted">
        {member.presence === "online" ? "Online" : "Away"}
      </span>
    </div>
  );
}
