import { Fragment } from "react";
import type { ChatMessage, Member } from "@/lib/chat";
import { DateDivider } from "../date-divider";
import { Message } from "../message";

type MessageListProps = {
  messages: ChatMessage[];
  members: Member[];
  onReply?: (messageId: string) => void;
};

/** Messages in order, with a divider wherever the day changes. */
export function MessageList({ messages, members, onReply }: MessageListProps) {
  return (
    <div className="flex flex-col gap-2">
      {messages.map((message, index) => {
        const author = members.find((m) => m.id === message.authorId);
        if (!author) return null;
        return (
          <Fragment key={message.id}>
            {message.day !== messages[index - 1]?.day && (
              <div className="px-4 py-1">
                <DateDivider label={message.day} />
              </div>
            )}
            <Message
              message={message}
              author={author}
              members={members}
              onReply={() => onReply?.(message.id)}
            />
          </Fragment>
        );
      })}
    </div>
  );
}
