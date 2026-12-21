import { useMemo, useSyncExternalStore } from "react";
import { avatarIcons, type Member, type Profile } from "./chat";

/**
 * Who this tab is. Kept in sessionStorage, so it survives a reload and each
 * new tab can join as someone else. Nothing here is saved to the database.
 */
export type Session = Pick<Member, "id" | "name" | "icon">;

const KEY = "elhuzain-chat-session";
const listeners = new Set<() => void>();

/** One word, so that @mentions can find the end of the name. */
const NAME = /^[\p{L}\p{M}\p{N}_]{2,20}$/u;

export function validateName(name: string, takenNames: string[]) {
  if (!NAME.test(name)) {
    return "Use 2 to 20 letters, numbers or underscores, with no spaces.";
  }
  const lower = name.toLowerCase();
  if (takenNames.some((taken) => taken.toLowerCase() === lower)) {
    return "Someone online is already using that name.";
  }
  return null;
}

function parse(raw: string | null): Session | null {
  try {
    const value = JSON.parse(raw ?? "null");
    return typeof value?.id === "string" &&
      NAME.test(value.name) &&
      avatarIcons.includes(value.icon)
      ? value
      : null;
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** undefined while rendering on the server, null when nobody has joined. */
export function useSession(): Session | null | undefined {
  const raw = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(KEY),
    () => undefined,
  );
  return useMemo(() => (raw === undefined ? undefined : parse(raw)), [raw]);
}

export function join(profile: Profile) {
  const session: Session = { id: crypto.randomUUID(), ...profile };
  sessionStorage.setItem(KEY, JSON.stringify(session));
  listeners.forEach((listener) => listener());
}

export function leave() {
  sessionStorage.removeItem(KEY);
  listeners.forEach((listener) => listener());
}
