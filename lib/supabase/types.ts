export type ChannelRow = {
  id: string;
  name: string;
  topic: string;
  created_at: string;
};

export type MessageRow = {
  id: string;
  channel_id: string;
  parent_id: string | null;
  content: string;
  user_name: string;
  user_icon: string;
  mentions: string[];
  created_at: string;
};

export type NewMessage = Omit<MessageRow, "created_at">;
