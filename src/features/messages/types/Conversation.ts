export type ChatAuthor = 'member' | 'participant';

export type ThreadMessage = {
  id: string;
  author: ChatAuthor;
  body: string;
  sentAtLabel: string;
  readLabel: string | null;
};

export type SharedQuote = {
  id: string;
  amountSoles: number;
  description: string;
  confirmed: boolean;
};

export type ConversationSummary = {
  id: string;
  participantName: string;
  photoUrl: string;
  tradeLabel: string;
  workerId: string;
  preview: string;
  sentAtLabel: string;
  unreadCount: number;
  presenceLabel: string;
};

export type ConversationThread = {
  summary: ConversationSummary;
  messages: readonly ThreadMessage[];
  quote: SharedQuote | null;
};
