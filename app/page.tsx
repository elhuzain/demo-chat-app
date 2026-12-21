import { ChatPage } from "@/components/page/chat-page";
import { channels, currentUserId, members, messages } from "@/lib/chat-sample";

export default function Home() {
  return (
    <main className="h-dvh">
      <ChatPage
        channels={channels}
        members={members}
        messages={messages}
        currentUserId={currentUserId}
        typing="Omar"
      />
    </main>
  );
}
