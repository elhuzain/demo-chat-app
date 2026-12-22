export type Presence = "online" | "away";

export const avatarIcons = [
  "star",
  "moon",
  "sun",
  "cloud",
  "bolt",
  "flame",
  "leaf",
  "flower",
  "mountain",
  "waves",
  "bird",
  "cat",
  "fish",
  "coffee",
  "cherry",
  "anchor",
  "compass",
  "rocket",
  "bike",
  "camera",
  "music",
  "book",
  "key",
  "umbrella",
] as const;

export type AvatarIcon = (typeof avatarIcons)[number];

/** How a person looks. Copied onto each message, because users aren't stored. */
export type Profile = {
  name: string;
  icon: AvatarIcon;
};

export type Member = Profile & {
  /** Random per tab. Never saved to the database. */
  id: string;
  presence: Presence;
  /** Short text on the right of the member row, e.g. "idle 12m" */
  note?: string;
};

export type Channel = {
  id: string;
  name: string;
  topic: string;
  unread?: boolean;
  mentions?: number;
};

export type Thread = {
  participants: Profile[];
  replies: number;
  lastReply: string;
};

export type ChatMessage = {
  id: string;
  author: Profile;
  /** Heading of the day group, e.g. "Today" */
  day: string;
  time: string;
  /** Markdown source */
  text: string;
  /** Names to highlight as mentions, saved when the message was sent */
  mentions: string[];
  /** Only set on this tab's own messages, until the server has them */
  status?: "sending" | "failed";
  thread?: Thread;
};
