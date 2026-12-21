import type { Member } from "@/lib/chat";
import { MemberItem } from "../member-item";

type MemberListProps = { label: string; members: Member[] };

export function MemberList({ label, members }: MemberListProps) {
  return (
    <section>
      <h3 className="type-label">
        {label} — {members.length}
      </h3>
      <ul className="mt-4 flex flex-col gap-3.5">
        {members.map((member) => (
          <li key={member.id}>
            <MemberItem member={member} />
          </li>
        ))}
      </ul>
    </section>
  );
}
