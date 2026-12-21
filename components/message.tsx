import type { ChatMessage, Member } from "@/lib/chat";
import { Avatar } from "./avatar";
import { Markdown } from "./list/markdown";
import { MessageActions } from "./message-actions";
import { ThreadSummary } from "./thread-summary";

type MessageProps = {
  message: ChatMessage;
  author: Member;
  /** Everyone who can be mentioned or appear in the thread */
  members: Member[];
  /** Show the hover state permanently */
  highlighted?: boolean;
  onReply?: () => void;
};

export function Message({
  message,
  author,
  members,
  highlighted,
  onReply,
}: MessageProps) {
  const { thread } = message;
  return (
    <article
      className={`group relative flex gap-3 rounded-md px-4 py-3 hover:bg-paper-raised focus-within:bg-paper-raised ${
        highlighted ? "bg-paper-raised" : ""
      }`}
    >
      <Avatar icon={author.icon} size="lg" />
      <div className="min-w-0 flex-1">
        <header className="flex items-baseline gap-2">
          <h4 className="type-body font-medium">{author.name}</h4>
          <time className="text-xs text-ink-muted">{message.time}</time>
        </header>
        <Markdown source={message.text} names={members.map((m) => m.name)} />
        {thread && (
          <div className="mt-2">
            <ThreadSummary
              participants={thread.participantIds.flatMap(
                (id) => members.find((m) => m.id === id) ?? [],
              )}
              replies={thread.replies}
              lastReply={thread.lastReply}
              onOpen={onReply}
            />
          </div>
        )}
      </div>
      <div
        className={`absolute -top-[18px] right-4 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100 ${
          highlighted ? "" : "opacity-0"
        }`}
      >
        <MessageActions onReply={onReply} />
      </div>
    </article>
  );
}
