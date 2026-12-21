export type Presence = "online" | "away";

export type AvatarIcon =
  | "anchor"
  | "bolt"
  | "coffee"
  | "compass"
  | "leaf"
  | "moon"
  | "star";

export type Member = {
  id: string;
  name: string;
  icon: AvatarIcon;
  presence: Presence;
  /** Short text on the right of the member row, e.g. "idle 12m" */
  note?: string;
};

export type Channel = {
  id: string;
  name: string;
  description: string;
  unread?: boolean;
  mentions?: number;
};

export type Thread = {
  participantIds: string[];
  replies: number;
  lastReply: string;
};

export type ChatMessage = {
  id: string;
  authorId: string;
  /** Heading of the day group, e.g. "Today" */
  day: string;
  time: string;
  /** Markdown source */
  text: string;
  thread?: Thread;
};
