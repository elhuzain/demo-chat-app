import { useEffect, useMemo, useRef, useState } from "react";
import type { Member } from "@/lib/chat";
import type { Session } from "@/lib/session";
import { connectToPresence, type PresenceEntry } from "@/lib/supabase";
import { toMember, toPeople } from "@/lib/to-members";
import { useIdle } from "./use-idle";
import { useNow } from "./use-now";

/** Everyone connected, this tab first. Shares this tab once it has joined. */
export function usePresence(session: Session | null | undefined): Member[] {
  const [people, setPeople] = useState<PresenceEntry[]>([]);
  const connection = useRef<ReturnType<typeof connectToPresence>>(null);
  const idleSince = useIdle();
  const now = useNow();

  useEffect(() => {
    const current = connectToPresence((entries) =>
      setPeople(toPeople(entries)),
    );
    connection.current = current;
    return () => current.disconnect();
  }, []);

  useEffect(() => {
    connection.current?.share(session ? { ...session, idleSince } : null);
  }, [session, idleSince]);

  return useMemo(() => {
    const date = new Date(now);
    const others = people
      .filter((person) => person.id !== session?.id)
      .map((person) => toMember(person, date));
    if (!session) return others;
    const self = toMember({ ...session, idleSince }, date);
    return [{ ...self, note: "you" }, ...others];
  }, [people, session, idleSince, now]);
}
