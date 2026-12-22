"use client";

import { useChat } from "@/hooks/use-chat";
import { useSession } from "@/hooks/use-session";
import type { Member } from "@/lib/chat";
import { findMentions } from "@/lib/markdown";
import { join, leave } from "@/lib/session";
import { ChatPage } from "./chat-page";
import { JoinPage } from "./join-page";

const MAX_MENTIONS = 20;

/** Shows the join screen until this tab has a name and icon, then the chat. */
export function ChatApp() {
  const session = useSession();
  const { channels, messages, connected, failed, send, retry } = useChat();

  // Server render: the session isn't known yet, so don't flash either screen
  if (session === undefined) return null;

  if (!session) {
    return <JoinPage takenNames={[]} onJoin={join} />;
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

  const members: Member[] = [{ ...session, presence: "online", note: "you" }];
  const names = members.map((m) => m.name);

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
