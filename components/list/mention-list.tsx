import type { Member } from "@/lib/chat";
import { MentionOption } from "../mention-option";

type MentionListProps = {
  /** Option ids are `${id}-${member.id}`, for aria-activedescendant */
  id: string;
  members: Member[];
  query: string;
  activeIndex: number;
  onPick?: (member: Member) => void;
};

export function MentionList({
  id,
  members,
  query,
  activeIndex,
  onPick,
}: MentionListProps) {
  return (
    <div id={id} role="listbox" aria-label="Members">
      {members.map((member, index) => (
        <MentionOption
          key={member.id}
          id={`${id}-${member.id}`}
          member={member}
          query={query}
          active={index === activeIndex}
          onPick={() => onPick?.(member)}
        />
      ))}
    </div>
  );
}
