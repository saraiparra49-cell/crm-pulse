export type View = "dashboard" | "chats" | "orders" | "customers" | "products";

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  customer: string;
  email: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
  channel: "web" | "instagram" | "whatsapp";
}

export interface Message {
  id: string;
  sender: "customer" | "agent";
  text: string;
  time: string;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  channel: "whatsapp" | "instagram" | "web";
  online: boolean;
  messages: Message[];
}
