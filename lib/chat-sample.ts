import type { Channel, ChatMessage, Member } from "./chat";

export const currentUserId = "ahmed";

export const members: Member[] = [
  { id: "ahmed", name: "Ahmed", icon: "star", presence: "online", note: "you" },
  { id: "lina", name: "Lina", icon: "moon", presence: "online" },
  { id: "omar", name: "Omar", icon: "bolt", presence: "online", note: "typing…" },
  { id: "salma", name: "Salma", icon: "coffee", presence: "online" },
  { id: "sara", name: "Sara", icon: "leaf", presence: "online" },
  { id: "karim", name: "Karim", icon: "anchor", presence: "away", note: "idle 12m" },
  { id: "youssef", name: "Youssef", icon: "compass", presence: "away", note: "idle 31m" },
];

export const channels: Channel[] = [
  { id: "general", name: "general", description: "Company-wide chat. Say hi." },
  { id: "design", name: "design", description: "Work in progress and feedback.", unread: true },
  { id: "random", name: "random", description: "Anything goes.", unread: true, mentions: 2 },
  { id: "announcements", name: "announcements", description: "News for everyone." },
  { id: "help", name: "help", description: "Ask a question.", unread: true, mentions: 1 },
  { id: "music-club", name: "music-club", description: "What are you listening to?" },
];

export const messages: Record<string, ChatMessage[]> = {
  general: [
    {
      id: "m1",
      authorId: "omar",
      day: "Today",
      time: "10:04",
      text: `Quick checklist before we merge the socket layer:
- Emit \`typing:start\` on keydown, throttled to 2s
- Drop users from the list on \`disconnect\`, not on blur
- _Don't_ persist anything server-side`,
      thread: {
        participantIds: ["sara", "lina"],
        replies: 3,
        lastReply: "9m ago",
      },
    },
    {
      id: "m2",
      authorId: "sara",
      day: "Today",
      time: "10:11",
      text: `@Ahmed can you check how code blocks render? This one wraps oddly:
\`\`\`
socket.on("presence", ({ id, status }) => {
  users.set(id, { ...users.get(id), status })
})
\`\`\``,
    },
    {
      id: "m3",
      authorId: "ahmed",
      day: "Today",
      time: "10:14",
      text: "Looks fine here. You can test it now: switch _Write_ to **Preview** before you send.",
    },
  ],
};
