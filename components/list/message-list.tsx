import { Fragment } from "react";
import type { ChatMessage } from "@/lib/chat";
import { DateDivider } from "../date-divider";
import { Message } from "../message";

type MessageListProps = {
  messages: ChatMessage[];
  onReply?: (messageId: string) => void;
  onRetry?: (messageId: string) => void;
};

/** Messages in order, with a divider wherever the day changes. */
export function MessageList({ messages, onReply, onRetry }: MessageListProps) {
  return (
    <div className="flex flex-col gap-2">
      {messages.map((message, index) => (
        <Fragment key={message.id}>
          {message.day !== messages[index - 1]?.day && (
            <div className="px-4 py-1">
              <DateDivider label={message.day} />
            </div>
          )}
          <Message
            message={message}
            onReply={() => onReply?.(message.id)}
            onRetry={() => onRetry?.(message.id)}
          />
        </Fragment>
      ))}
    </div>
  );
}
