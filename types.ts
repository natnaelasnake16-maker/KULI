
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  verified: boolean;
  trustScore: number;
  completedDeliveries: number;
  role: 'user' | 'verified' | 'admin';
  bio?: string;
  joinedDate: string;
  location?: string;
}

export interface PostPreferences {
  meetAtAirport: boolean;
  meetInCity: boolean;
  canPickup: boolean;
}

export interface Post {
  id: string;
  ownerId: string;
  owner: User;
  title: string;
  description: string;
  originCountry: string;
  originCity: string;
  originAirport: string;
  destinationCountry: string;
  destinationCity: string;
  destinationAirport: string;
  departureDate: string;
  arrivalDate: string;
  availableKg: number;
  pricePerKg: number;
  currency: string;
  coverImages: string[];
  categories: string[];
  preferences?: PostPreferences;
  status: 'active' | 'booked' | 'completed';
  tags: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  postId: string;
  travelerId: string;
  senderId: string;
  kg: number;
  totalPrice: number;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  date: string;
}

export interface Review {
  id: string;
  authorId: string;
  targetId: string; // user or post
  rating: number;
  text: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isAi?: boolean;
}

export interface Conversation {
  id: string;
  partnerId: string;
  partner: User;
  lastMessage: string;
  unreadCount: number;
  updatedAt: string;
  messages: ChatMessage[];
}
