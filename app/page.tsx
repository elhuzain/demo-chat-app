import { ChatApp } from "@/components/page/chat-app";
import { channels, currentUserId, members, messages } from "@/lib/chat-sample";

export default function Home() {
  return (
    <main className="h-dvh">
      <ChatApp
        channels={channels}
        members={members.filter((m) => m.id !== currentUserId)}
        messages={messages}
      />
    </main>
  );
}
