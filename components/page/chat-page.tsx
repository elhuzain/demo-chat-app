"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import type { Channel, ChatMessage, Member } from "@/lib/chat";
import { Button } from "../button";
import { ChannelView } from "../container/channel-view";
import { MembersPanel } from "../container/members-panel";
import { Sidebar } from "../container/sidebar";

type ChatPageProps = {
  channels: Channel[];
  members: Member[];
  messages: Record<string, ChatMessage[]>;
  currentUserId: string;
  /** Name of whoever is typing in the first channel */
  typing?: string;
  initialDraft?: string;
  /** False while the live connection is down */
  connected?: boolean;
  onSend?: (channelId: string, text: string) => void;
  onRetry?: (messageId: string) => void;
  onLeave?: () => void;
};

/**
 * The whole chat screen. Fills its parent, and adapts to the parent's width
 * rather than the window's.
 */
export function ChatPage({
  channels,
  members,
  messages,
  currentUserId,
  typing,
  initialDraft,
  connected,
  onSend,
  onRetry,
  onLeave,
}: ChatPageProps) {
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState(channels[0]?.id);
  const [navOpen, setNavOpen] = useState(false);

  const channel = channels.find((c) => c.id === activeId) ?? channels[0];
  const user = members.find((m) => m.id === currentUserId);
  if (!channel || !user) return null;

  function selectChannel(id: string) {
    setActiveId(id);
    setNavOpen(false);
    setSeenIds((ids) => [...ids, id]);
  }

  const isFirst = channel.id === channels[0].id;

  return (
    <div className="@container h-full">
      <div className="relative flex h-full overflow-hidden bg-paper text-ink">
        <div
          className={`${
            navOpen ? "absolute inset-y-0 left-0 z-20 shadow-soft" : "hidden"
          } @[720px]:static @[720px]:block @[720px]:shadow-none`}
        >
          <Sidebar
            channels={channels.map((c) =>
              seenIds.includes(c.id) ? { ...c, unread: false, mentions: 0 } : c,
            )}
            activeId={channel.id}
            user={user}
            onSelectChannel={selectChannel}
            onLeave={onLeave}
          />
        </div>
        {navOpen && (
          <button
            type="button"
            aria-label="Close channels"
            onClick={() => setNavOpen(false)}
            className="absolute inset-0 z-10 bg-paper/70 @[720px]:hidden"
          />
        )}
        <ChannelView
          key={channel.id}
          channel={channel}
          messages={messages[channel.id] ?? []}
          members={members}
          typing={isFirst ? typing : undefined}
          initialDraft={isFirst ? initialDraft : undefined}
          connected={connected}
          onSend={(text) => onSend?.(channel.id, text)}
          onRetry={onRetry}
          leading={
            <Button
              variant="text"
              aria-label="Show channels"
              aria-expanded={navOpen}
              onClick={() => setNavOpen(true)}
              className="size-9 @[720px]:hidden"
            >
              <Menu size={18} strokeWidth={1.5} aria-hidden />
            </Button>
          }
        />
        <div className="hidden @[1080px]:block">
          <MembersPanel channelName={channel.name} members={members} />
        </div>
      </div>
    </div>
  );
}
