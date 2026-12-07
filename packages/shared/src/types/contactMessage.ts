export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactMessageCreate {
  name: string;
  email: string;
  message: string;
}
