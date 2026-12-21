"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import type { Channel, ChatMessage, Member, Profile } from "@/lib/chat";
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
  onLeave?: () => void;
};

/**
 * The whole chat screen. Fills its parent, and adapts to the parent's width
 * rather than the window's. State is local: nothing is sent to a server.
 */
export function ChatPage({
  channels: initialChannels,
  members,
  messages: initialMessages,
  currentUserId,
  typing,
  initialDraft,
  onLeave,
}: ChatPageProps) {
  const [channels, setChannels] = useState(initialChannels);
  const [messages, setMessages] = useState(initialMessages);
  const [activeId, setActiveId] = useState(initialChannels[0]?.id);
  const [navOpen, setNavOpen] = useState(false);

  const channel = channels.find((c) => c.id === activeId);
  const user = members.find((m) => m.id === currentUserId);
  if (!channel || !user) return null;

  function selectChannel(id: string) {
    setActiveId(id);
    setNavOpen(false);
    setChannels((all) =>
      all.map((c) => (c.id === id ? { ...c, unread: false, mentions: 0 } : c)),
    );
  }

  function send(author: Profile, channelId: string, text: string) {
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      author,
      day: "Today",
      time: new Date().toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      text,
    };
    setMessages((all) => ({
      ...all,
      [channelId]: [...(all[channelId] ?? []), message],
    }));
  }

  const isFirst = channel.id === initialChannels[0].id;

  return (
    <div className="@container h-full">
      <div className="relative flex h-full overflow-hidden bg-paper text-ink">
        <div
          className={`${
            navOpen ? "absolute inset-y-0 left-0 z-20 shadow-soft" : "hidden"
          } @[720px]:static @[720px]:block @[720px]:shadow-none`}
        >
          <Sidebar
            channels={channels}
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
          onSend={(text) => send({ name: user.name, icon: user.icon }, channel.id, text)}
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
