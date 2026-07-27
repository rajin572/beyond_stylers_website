// The other participant in a chat / the sender of a message (populated on REST).
export interface IChatParticipant {
  _id: string;
  fullName: string;
  profileImage: string;
}

// Compact last-message summary carried on the chat-list item and the
// `receiveMessage` socket payload. `sender` here is a bare user id string.
export interface IChatLastMessage {
  text: string;
  file: string[];
  sender: string;
  createdAt?: string;
}

// GET /chats/list → data.chats[]
export interface IConversation {
  _id: string;
  userId: IChatParticipant; // the OTHER participant, already populated by the API
  unreadCount: number;
  lastMessage: IChatLastMessage | null;
  updatedAt: string;
  createdAt: string;
}

// GET /chats/:chatId/messages → data.messages[]
// `sender` is a populated object over REST, but a bare id string on the
// `receiveMessage` socket event — normalise with getSenderId() before comparing.
export interface IMessage {
  _id: string;
  chatId: string;
  sender: IChatParticipant | string;
  file: string[];
  text: string;
  createdAt: string;
  updatedAt?: string;
}

// Payload of the `receiveMessage` socket event.
export interface IReceiveMessagePayload {
  chatId: string;
  message: IMessage;
  lastMessage: IChatLastMessage;
}

// Resolve a message's sender to an id string regardless of shape.
export const getSenderId = (sender: IMessage["sender"]): string =>
  typeof sender === "string" ? sender : sender?._id;
