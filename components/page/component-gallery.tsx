"use client";

import { useState } from "react";
import type { AvatarIcon, ChatMessage } from "@/lib/chat";
import {
  channels,
  currentUserId,
  members,
  messages as sampleMessages,
} from "@/lib/chat-sample";
import { formatTime } from "@/lib/format-date";
import { findMentions } from "@/lib/markdown";
import { Avatar } from "../avatar";
import { AvatarOption } from "../avatar-option";
import { Badge } from "../badge";
import { Button } from "../button";
import { ChannelHeading } from "../channel-heading";
import { ChannelItem } from "../channel-item";
import { CodeBlock } from "../code-block";
import { ChannelView } from "../container/channel-view";
import { Composer } from "../container/composer";
import { Frame } from "../container/frame";
import { GallerySection } from "../container/gallery-section";
import { MembersPanel } from "../container/members-panel";
import { MentionMenu } from "../container/mention-menu";
import { PanelHeader } from "../container/panel-header";
import { Sidebar } from "../container/sidebar";
import { DateDivider } from "../date-divider";
import { InlineCode } from "../inline-code";
import { AvatarPicker } from "../list/avatar-picker";
import { AvatarStack } from "../list/avatar-stack";
import { ChannelList } from "../list/channel-list";
import { Markdown } from "../list/markdown";
import { MemberList } from "../list/member-list";
import { MentionList } from "../list/mention-list";
import { MessageList } from "../list/message-list";
import { SegmentedControl } from "../list/segmented-control";
import { Logo } from "../logo";
import { MemberItem } from "../member-item";
import { Mention } from "../mention";
import { MentionOption } from "../mention-option";
import { Message } from "../message";
import { MessageActions } from "../message-actions";
import { PresenceDot } from "../presence-dot";
import { Specimen } from "../specimen";
import { ThreadSummary } from "../thread-summary";
import { TextField } from "../text-field";
import { TypingIndicator } from "../typing-indicator";
import { UserCard } from "../user-card";
import { ChatPage } from "./chat-page";
import { JoinPage } from "./join-page";

const [ahmed, lina, omar, salma, sara, karim] = members;
const [general, design, random, announcements] = channels;
const online = members.filter((m) => m.presence === "online");
const names = members.map((m) => m.name);

export function ComponentGallery() {
  const [channelId, setChannelId] = useState(general.id);
  const [icon, setIcon] = useState<AvatarIcon>("star");
  const [messages, setMessages] = useState(sampleMessages);
  const [mode, setMode] = useState<"Write" | "Preview">("Write");

  function send(id: string, text: string) {
    const message: ChatMessage = {
      id: crypto.randomUUID(),
      author: ahmed,
      day: "Today",
      time: formatTime(new Date()),
      text,
      mentions: findMentions(text, names),
    };
    setMessages((all) => ({ ...all, [id]: [...(all[id] ?? []), message] }));
  }

  return (
    <main className="mx-auto w-full max-w-[1504px] px-gutter py-space-l">
      <h1 className="type-h1">Components</h1>
      <p className="type-body-lg mt-space-s max-w-narrow text-ink-soft">
        Every piece of the chat interface, from single elements to the full
        page.
      </p>

      <GallerySection
        title="Blocks"
        description="Single elements that everything else is built from."
      >
        <Specimen name="Logo" path="logo.tsx">
          <Logo />
        </Specimen>
        <Specimen name="Button" path="button.tsx">
          <div className="flex flex-wrap items-center gap-space-s">
            <Button variant="primary">
              Send <span aria-hidden>↵</span>
            </Button>
            <Button>Edit channel</Button>
            <Button variant="text">+ New channel</Button>
            <Button variant="link">Leave</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </Specimen>
        <Specimen name="Avatar" path="avatar.tsx">
          <div className="flex flex-wrap items-center gap-space-s">
            <Avatar icon="star" size="lg" presence="online" />
            <Avatar icon="bolt" size="lg" />
            <Avatar icon="coffee" presence="online" />
            <Avatar icon="anchor" presence="away" />
            <Avatar icon="compass" />
            <Avatar icon="leaf" size="sm" />
            <Avatar icon="moon" size="sm" />
          </div>
        </Specimen>
        <Specimen name="Avatar option" path="avatar-option.tsx">
          <div className="flex gap-frame-pad">
            <AvatarOption icon="cat" name="example-icon" defaultChecked />
            <AvatarOption icon="bird" name="example-icon" />
          </div>
        </Specimen>
        <Specimen name="Text field" path="text-field.tsx">
          <div className="flex max-w-80 flex-col gap-space-s">
            <TextField label="Name" placeholder="Lina" />
            <TextField
              label="Name"
              defaultValue="Omar"
              error="Someone online is already using that name."
            />
          </div>
        </Specimen>
        <Specimen name="Presence dot" path="presence-dot.tsx">
          <div className="flex items-center gap-space-s">
            <PresenceDot presence="online" />
            <PresenceDot presence="away" />
          </div>
        </Specimen>
        <Specimen name="Badge" path="badge.tsx">
          <div className="flex items-center gap-space-s">
            <Badge count={2} />
            <Badge count={24} />
            <Badge count={120} />
          </div>
        </Specimen>
        <Specimen name="Channel item" path="channel-item.tsx">
          <div className="flex max-w-60 flex-col gap-1">
            <ChannelItem channel={general} active />
            <ChannelItem channel={design} />
            <ChannelItem channel={random} />
            <ChannelItem channel={announcements} />
          </div>
        </Specimen>
        <Specimen name="Channel heading" path="channel-heading.tsx">
          <ChannelHeading name={general.name} topic={general.topic} />
        </Specimen>
        <Specimen name="Member item" path="member-item.tsx">
          <div className="flex max-w-64 flex-col gap-3.5">
            <MemberItem member={omar} />
            <MemberItem member={karim} />
          </div>
        </Specimen>
        <Specimen name="User card" path="user-card.tsx">
          <div className="max-w-56">
            <UserCard member={ahmed} />
          </div>
        </Specimen>
        <Specimen name="Date divider" path="date-divider.tsx">
          <DateDivider label="Today" />
        </Specimen>
        <Specimen name="Message" path="message.tsx">
          <div className="pt-4">
            <Message
              message={sampleMessages.general[0]}
              highlighted
            />
            <Message
              message={{ ...sampleMessages.general[2], status: "failed" }}
            />
          </div>
        </Specimen>
        <Specimen name="Message actions" path="message-actions.tsx">
          <div className="flex">
            <MessageActions />
          </div>
        </Specimen>
        <Specimen name="Thread summary" path="thread-summary.tsx">
          <ThreadSummary
            participants={[sara, lina]}
            replies={3}
            lastReply="9m ago"
          />
        </Specimen>
        <Specimen name="Mention" path="mention.tsx">
          <Mention name="Ahmed" />
        </Specimen>
        <Specimen name="Mention option" path="mention-option.tsx">
          <div role="listbox" aria-label="Example options" className="max-w-80">
            <MentionOption member={sara} query="Sa" active />
            <MentionOption member={salma} query="Sa" />
          </div>
        </Specimen>
        <Specimen name="Inline code" path="inline-code.tsx">
          <InlineCode>typing:start</InlineCode>
        </Specimen>
        <Specimen name="Code block" path="code-block.tsx">
          <CodeBlock
            code={`socket.on("disconnect", () => {\n  users.delete(socket.id)\n})`}
          />
        </Specimen>
        <Specimen name="Typing indicator" path="typing-indicator.tsx">
          <TypingIndicator name="Omar" />
        </Specimen>
      </GallerySection>

      <GallerySection
        title="Lists"
        description="Elements that repeat a block for each item in their data."
      >
        <Specimen name="Channel list" path="list/channel-list.tsx">
          <div className="max-w-60">
            <ChannelList
              channels={channels}
              activeId={channelId}
              onSelect={setChannelId}
            />
          </div>
        </Specimen>
        <Specimen name="Member list" path="list/member-list.tsx">
          <div className="max-w-64">
            <MemberList label="Online" members={online} />
          </div>
        </Specimen>
        <Specimen name="Message list" path="list/message-list.tsx">
          <MessageList messages={sampleMessages.general} />
        </Specimen>
        <Specimen name="Mention list" path="list/mention-list.tsx">
          <div className="max-w-80">
            <MentionList
              id="gallery-mention-list"
              members={[sara, salma]}
              query="Sa"
              activeIndex={0}
            />
          </div>
        </Specimen>
        <Specimen name="Avatar picker" path="list/avatar-picker.tsx">
          <div className="max-w-96">
            <AvatarPicker value={icon} onChange={setIcon} />
          </div>
        </Specimen>
        <Specimen name="Avatar stack" path="list/avatar-stack.tsx">
          <AvatarStack members={[sara, lina, omar]} />
        </Specimen>
        <Specimen name="Segmented control" path="list/segmented-control.tsx">
          <SegmentedControl
            label="Example mode"
            options={["Write", "Preview"]}
            value={mode}
            onChange={setMode}
          />
        </Specimen>
        <Specimen name="Markdown" path="list/markdown.tsx">
          <Markdown
            source={
              "Hi @Sara, this is **bold**, _italic_ and `code`.\n- First item\n- Second item"
            }
            names={names}
          />
        </Specimen>
      </GallerySection>

      <GallerySection
        title="Containers"
        description="Elements that hold and arrange other elements."
      >
        <Specimen name="Frame" path="container/frame.tsx">
          <Frame className="max-w-narrow">
            <p className="type-body p-space-m text-ink-soft">
              A raised panel inside a mat.
            </p>
          </Frame>
        </Specimen>
        <Specimen name="Panel header" path="container/panel-header.tsx">
          <PanelHeader>
            <ChannelHeading name={design.name} />
            <Button>Edit channel</Button>
          </PanelHeader>
        </Specimen>
        <Specimen name="Mention menu" path="container/mention-menu.tsx">
          <MentionMenu
            id="gallery-mention-menu"
            members={[sara, salma]}
            query="Sa"
            activeIndex={0}
          />
        </Specimen>
        <Specimen name="Composer" path="container/composer.tsx">
          <Composer
            members={members}
            initialDraft="Try **Preview**, or type @ to mention someone"
          />
        </Specimen>
        <Specimen name="Sidebar" path="container/sidebar.tsx">
          <div className="flex h-[600px]">
            <Sidebar
              channels={channels}
              activeId={channelId}
              user={ahmed}
              onSelectChannel={setChannelId}
            />
          </div>
        </Specimen>
        <Specimen name="Members panel" path="container/members-panel.tsx">
          <div className="flex h-[520px]">
            <MembersPanel channelName={general.name} members={members} />
          </div>
        </Specimen>
        <Specimen name="Channel view" path="container/channel-view.tsx">
          <div className="@container h-[800px] border border-line">
            <ChannelView
              channel={general}
              messages={sampleMessages.general}
              members={members}
              typing="Omar"
            />
          </div>
        </Specimen>
      </GallerySection>

      <GallerySection
        title="Pages"
        description="The full screens. Join, switch channels, mention someone, or send a message."
      >
        <div className="mb-space-m h-[720px] overflow-hidden rounded-md border border-line">
          <JoinPage takenNames={names} />
        </div>
        <div className="h-[900px] overflow-hidden rounded-md border border-line">
          <ChatPage
            channels={channels}
            members={members}
            messages={messages}
            currentUserId={currentUserId}
            typing="Omar"
            initialDraft="Hey @Sa"
            onSend={send}
          />
        </div>
      </GallerySection>
    </main>
  );
}
