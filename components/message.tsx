import type { ChatMessage } from "@/lib/chat";
import { Avatar } from "./avatar";
import { Button } from "./button";
import { Markdown } from "./list/markdown";
import { MessageActions } from "./message-actions";
import { ThreadSummary } from "./thread-summary";

type MessageProps = {
  message: ChatMessage;
  /** Show the hover state permanently */
  highlighted?: boolean;
  onReply?: () => void;
  /** Send again, after a failure */
  onRetry?: () => void;
};

export function Message({
  message,
  highlighted,
  onReply,
  onRetry,
}: MessageProps) {
  const { author, status, thread } = message;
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
          {status === "sending" && (
            <span className="text-xs text-ink-muted">Sending…</span>
          )}
        </header>
        <Markdown source={message.text} names={message.mentions} />
        {status === "failed" && (
          <p role="alert" className="mt-1 flex gap-2 text-caption text-ink-soft">
            Not sent.
            <Button variant="link" onClick={onRetry}>
              Try again
            </Button>
          </p>
        )}
        {thread && (
          <div className="mt-2">
            <ThreadSummary
              participants={thread.participants}
              replies={thread.replies}
              lastReply={thread.lastReply}
              onOpen={onReply}
            />
          </div>
        )}
      </div>
      {!status && (
        <div
          className={`absolute -top-[18px] right-4 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100 ${
            highlighted ? "" : "opacity-0"
          }`}
        >
          <MessageActions onReply={onReply} />
        </div>
      )}
    </article>
  );
}
