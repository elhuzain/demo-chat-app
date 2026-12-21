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
  /** Extra control before the heading, e.g. a menu button on small screens */
  leading?: ReactNode;
  onSend?: (text: string) => void;
  onEditChannel?: () => void;
  onReply?: (messageId: string) => void;
};

export function ChannelView({
  channel,
  messages,
  members,
  typing,
  initialDraft,
  leading,
  onSend,
  onEditChannel,
  onReply,
}: ChannelViewProps) {
  const scroller = useRef<HTMLDivElement>(null);

  // Keep the newest message in view
  useEffect(() => {
    const element = scroller.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [messages.length]);

  return (
    <section className="flex h-full min-w-0 flex-1 flex-col bg-paper">
      <PanelHeader className="px-4 @[720px]:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {leading}
          <ChannelHeading
            name={channel.name}
            description={channel.description}
          />
        </div>
        <Button onClick={onEditChannel}>Edit channel</Button>
      </PanelHeader>
      <div
        ref={scroller}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto pt-8 pb-3 @[720px]:px-4"
      >
        <div className="mt-auto">
          {messages.length > 0 ? (
            <MessageList
              messages={messages}
              members={members}
              onReply={onReply}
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
          onSend={onSend}
        />
        <div className="flex h-9 items-center px-3">
          {typing && <TypingIndicator name={typing} />}
        </div>
      </div>
    </section>
  );
}
