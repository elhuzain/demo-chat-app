import type { Member } from "./chat";
import { formatIdle } from "./format-date";
import { isSession } from "./session";
import type { PresenceEntry } from "./supabase";

/** Valid entries, one per person. A duplicated tab shares its original's id. */
export function toPeople(entries: unknown[]): PresenceEntry[] {
  const people = new Map<string, PresenceEntry>();
  for (const entry of entries) {
    if (!isPresenceEntry(entry)) continue;
    const known = people.get(entry.id);
    if (!known || lastUsed(entry) > lastUsed(known)) people.set(entry.id, entry);
  }
  return [...people.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function toMember(
  { id, name, icon, idleSince }: PresenceEntry,
  now: Date,
): Member {
  return idleSince === null
    ? { id, name, icon, presence: "online" }
    : {
        id,
        name,
        icon,
        presence: "away",
        note: formatIdle(new Date(idleSince), now),
      };
}

function isPresenceEntry(value: unknown): value is PresenceEntry {
  if (!isSession(value)) return false;
  const { idleSince } = value as Partial<PresenceEntry>;
  return idleSince === null || Number.isFinite(idleSince);
}

function lastUsed({ idleSince }: PresenceEntry) {
  return idleSince ?? Infinity;
}
