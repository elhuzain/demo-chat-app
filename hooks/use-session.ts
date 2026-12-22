import { useMemo, useSyncExternalStore } from "react";
import {
  parseSession,
  readSession,
  subscribeToSession,
  type Session,
} from "@/lib/session";

/** undefined while rendering on the server, null when nobody has joined. */
export function useSession(): Session | null | undefined {
  const raw = useSyncExternalStore(
    subscribeToSession,
    readSession,
    () => undefined,
  );
  return useMemo(() => (raw === undefined ? undefined : parseSession(raw)), [raw]);
}
