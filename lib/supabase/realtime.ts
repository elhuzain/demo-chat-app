import { getSupabase } from "./client";
import type { MessageRow } from "./types";

type ChatListeners = {
  onMessage: (message: MessageRow) => void;
  onChannelsChange: () => void;
  /** Called with true once changes are flowing, including after a reconnect. */
  onLiveChange: (live: boolean) => void;
};

/** Returns a function that ends the subscription. */
export function subscribeToChat({
  onMessage,
  onChannelsChange,
  onLiveChange,
}: ChatListeners): () => void {
  const supabase = getSupabase();
  const subscription = supabase
    .channel(`chat-${crypto.randomUUID()}`)
    .on<MessageRow>(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "message" },
      ({ new: message }) => onMessage(message),
    )
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "channel" },
      () => onChannelsChange(),
    )
    // Changes can start flowing seconds after SUBSCRIBED, so wait for this event
    .on("system", {}, ({ extension, status }) => {
      if (extension === "postgres_changes") onLiveChange(status === "ok");
    })
    .subscribe((status) => {
      if (status !== "SUBSCRIBED") onLiveChange(false);
    });

  return () => void supabase.removeChannel(subscription);
}
