export type MessageType = 'user' | 'bot';

export interface ChatMessage {
  type: MessageType;
  content: string;
  timestamp: Date;
  file?: {
    name: string;
  };
}
