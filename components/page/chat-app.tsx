"use client";

import { useChat } from "@/hooks/use-chat";
import { usePresence } from "@/hooks/use-presence";
import { useSession } from "@/hooks/use-session";
import { findMentions } from "@/lib/markdown";
import { join, leave } from "@/lib/session";
import { ChatPage } from "./chat-page";
import { JoinPage } from "./join-page";

const MAX_MENTIONS = 20;

/** Shows the join screen until this tab has a name and icon, then the chat. */
export function ChatApp() {
  const session = useSession();
  const members = usePresence(session);
  const { channels, messages, connected, failed, send, retry } = useChat();

  // Server render: the session isn't known yet, so don't flash either screen
  if (session === undefined) return null;

  const names = members.map((m) => m.name);

  if (!session) {
    return <JoinPage takenNames={names} onJoin={join} />;
  }

  if (!channels) {
    return (
      <p
        role="status"
        className="type-body flex h-full items-center justify-center px-4 text-ink-soft"
      >
        {failed ? "The chat could not be loaded. Trying again…" : "Loading…"}
      </p>
    );
  }

  return (
    <ChatPage
      channels={channels}
      members={members}
      messages={messages}
      currentUserId={session.id}
      connected={connected}
      onSend={(channelId, text) =>
        send(
          session,
          channelId,
          text,
          findMentions(text, names).slice(0, MAX_MENTIONS),
        )
      }
      onRetry={retry}
      onLeave={leave}
    />
  );
}
