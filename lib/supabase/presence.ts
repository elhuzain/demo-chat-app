import type { Session } from "../session";
import { getSupabase } from "./client";

export type PresenceEntry = Session & {
  /** When this tab was last used, in ms, or null while it's in use */
  idleSince: number | null;
};

type PresenceConnection = {
  /** Shows this tab to everyone, or hides it with null. */
  share: (entry: PresenceEntry | null) => void;
  disconnect: () => void;
};

// Reusing a topic before its old channel has closed returns the closing channel
let closing: Promise<unknown> = Promise.resolve();

/**
 * Entries come from other browsers and aren't validated. Called with all of
 * them each time any of them changes.
 */
export function connectToPresence(
  onChange: (entries: unknown[]) => void,
): PresenceConnection {
  const supabase = getSupabase();
  let channel: ReturnType<typeof supabase.channel> | undefined;
  let shared: PresenceEntry | null = null;
  let subscribed = false;
  let active = true;

  void closing.then(() => {
    if (!active) return;
    const current = supabase.channel("presence");
    channel = current;
    current
      .on("presence", { event: "sync" }, () => {
        if (active) onChange(Object.values(current.presenceState()).flat());
      })
      .subscribe((status) => {
        subscribed = status === "SUBSCRIBED";
        // The server forgets this tab whenever the connection drops
        if (active && subscribed && shared) void current.track(shared);
      });
  });

  return {
    share(entry) {
      shared = entry;
      if (!channel || !subscribed) return;
      void (entry ? channel.track(entry) : channel.untrack());
    },
    disconnect() {
      active = false;
      if (channel) closing = supabase.removeChannel(channel);
    },
  };
}
