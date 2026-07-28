export interface INotificationMessage {
  title: string;
  body: string;
}

export interface INotification {
  _id: string;
  message: INotificationMessage;
  senderId: string;
  receiverId: string;
  type: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface INotificationMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}
