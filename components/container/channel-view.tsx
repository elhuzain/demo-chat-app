"use client";

import { useEffect, useRef, type ReactNode } from "react";
import type { Channel, ChatMessage, Member } from "@/lib/chat";
import { Button } from "../button";
import { ChannelHeading } from "../channel-heading";
import { MessageList } from "../list/message-list";
import { TypingIndicator } from "../typing-indicator";
import { Composer } from "./composer";
import { PanelHeader } from "./panel-header";

type ChannelViewProps = {
  channel: Channel;
  messages: ChatMessage[];
  members: Member[];
  /** Name of whoever is typing */
  typing?: string;
  initialDraft?: string;
  /** False while the live connection is down */
  connected?: boolean;
  /** Extra control before the heading, e.g. a menu button on small screens */
  leading?: ReactNode;
  onSend?: (text: string) => void;
  onEditChannel?: () => void;
  onReply?: (messageId: string) => void;
  onRetry?: (messageId: string) => void;
};

export function ChannelView({
  channel,
  messages,
  members,
  typing,
  initialDraft,
  connected = true,
  leading,
  onSend,
  onEditChannel,
  onReply,
  onRetry,
}: ChannelViewProps) {
  const scroller = useRef<HTMLDivElement>(null);
  const atBottom = useRef(true);
  const lastStatus = messages.at(-1)?.status;

  // Follow new messages, unless the reader has scrolled up
  useEffect(() => {
    const element = scroller.current;
    if (element && atBottom.current) element.scrollTop = element.scrollHeight;
  }, [messages.length, lastStatus]);

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col bg-paper">
      <PanelHeader className="px-4 @[720px]:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {leading}
          <ChannelHeading name={channel.name} topic={channel.topic} />
        </div>
        <Button onClick={onEditChannel}>Edit channel</Button>
      </PanelHeader>
      <div
        ref={scroller}
        onScroll={({ currentTarget: el }) => {
          atBottom.current =
            el.scrollHeight - el.scrollTop - el.clientHeight < 80;
        }}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-8 pb-3 @[720px]:px-4"
      >
        <div className="mt-auto">
          {messages.length > 0 ? (
            <MessageList
              messages={messages}
              onReply={onReply}
              onRetry={onRetry}
            />
          ) : (
            <p className="type-body px-4 text-ink-muted">
              No messages in #{channel.name} yet.
            </p>
          )}
        </div>
      </div>
      <div className="px-4 @[720px]:px-8">
        <Composer
          members={members}
          initialDraft={initialDraft}
          onSend={(text) => {
            atBottom.current = true;
            onSend?.(text);
          }}
        />
        <div className="flex h-9 items-center px-3">
          {connected ? (
            typing && <TypingIndicator name={typing} />
          ) : (
            <p role="status" className="text-xs text-ink-muted">
              Reconnecting…
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
