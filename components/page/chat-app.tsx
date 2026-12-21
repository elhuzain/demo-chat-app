"use client";

import type { Channel, ChatMessage, Member } from "@/lib/chat";
import { join, leave, useSession } from "@/lib/session";
import { ChatPage } from "./chat-page";
import { JoinPage } from "./join-page";

type ChatAppProps = {
  channels: Channel[];
  /** Everyone else online */
  members: Member[];
  messages: Record<string, ChatMessage[]>;
};

/** Shows the join screen until this tab has a name and icon, then the chat. */
export function ChatApp({ channels, members, messages }: ChatAppProps) {
  const session = useSession();

  // Server render: the session isn't known yet, so don't flash either screen
  if (session === undefined) return null;

  if (!session) {
    return <JoinPage takenNames={members.map((m) => m.name)} onJoin={join} />;
  }

  return (
    <ChatPage
      channels={channels}
      members={[{ ...session, presence: "online", note: "you" }, ...members]}
      messages={messages}
      currentUserId={session.id}
      onLeave={leave}
    />
  );
}
