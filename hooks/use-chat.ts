import { useCallback, useEffect, useMemo, useState } from "react";
import type { Profile } from "@/lib/chat";
import {
  getChannels,
  getMessages,
  subscribeToChat,
  type ChannelRow,
  type MessageRow,
} from "@/lib/supabase";
import { toChatMessages } from "@/lib/to-chat-messages";
import { useNow } from "./use-now";
import { useOutbox } from "./use-outbox";

const RETRY_DELAY = 5_000;

/** All channels and messages, kept live for as long as the app is open. */
export function useChat() {
  const [channels, setChannels] = useState<ChannelRow[] | null>(null);
  const [rows, setRows] = useState<Record<string, MessageRow>>({});
  const [live, setLive] = useState(true);
  const [failed, setFailed] = useState(false);
  const now = useNow();

  const addMessages = useCallback((added: MessageRow[]) => {
    setRows((current) => ({
      ...current,
      ...Object.fromEntries(added.map((row) => [row.id, row])),
    }));
  }, []);

  const outbox = useOutbox((message) => addMessages([message]));

  useEffect(() => {
    let active = true;
    let latestLoad = 0;
    let retry: ReturnType<typeof setTimeout> | undefined;

    async function load() {
      const turn = ++latestLoad;
      const isStale = () => !active || turn !== latestLoad;
      clearTimeout(retry);
      try {
        const [nextChannels, messages] = await Promise.all([
          getChannels(),
          getMessages(),
        ]);
        if (isStale()) return;
        setChannels(nextChannels);
        addMessages(messages);
        setFailed(false);
      } catch (error) {
        if (isStale()) return;
        console.error("Could not load the chat:", error);
        setFailed(true);
        retry = setTimeout(load, RETRY_DELAY);
      }
    }

    const unsubscribe = subscribeToChat({
      onMessage: (message) => addMessages([message]),
      onChannelsChange: load,
      onLiveChange: (isLive) => {
        if (!active) return;
        setLive(isLive);
        if (isLive) void load();
      },
    });
    // Fills the screen while the subscription is still connecting
    void load();

    return () => {
      active = false;
      clearTimeout(retry);
      unsubscribe();
    };
  }, [addMessages]);

  function send(
    author: Profile,
    channelId: string,
    text: string,
    mentions: string[],
  ) {
    void outbox.send({
      id: crypto.randomUUID(),
      channel_id: channelId,
      parent_id: null,
      content: text,
      user_name: author.name,
      user_icon: author.icon,
      mentions,
    });
  }

  const messages = useMemo(
    () => toChatMessages(rows, outbox.outbox, new Date(now)),
    [rows, outbox.outbox, now],
  );

  return {
    /** null until the first load finishes */
    channels,
    messages,
    failed,
    connected: live && !failed,
    send,
    retry: outbox.retry,
  };
}
