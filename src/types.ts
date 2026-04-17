export type UserRole = 'user' | 'tipster';

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL: string;
  email: string;
  role: UserRole;
  bio?: string;
  followersCount: number;
  followingCount: number;
  winRatio: number;
  profitability: number;
  totalTips: number;
  createdAt: any;
}

export interface Tip {
  id: string;
  tipsterId: string;
  tipsterName: string;
  tipsterPhotoURL?: string;
  code: string;
  company: string;
  odds: number;
  description: string;
  status: 'pending' | 'won' | 'lost';
  createdAt: any;
  commentsCount: number;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userPhotoURL: string;
  content: string;
  createdAt: any;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'new_tip' | 'new_follower' | 'new_message' | 'status_change';
  fromId: string;
  fromName: string;
  data: any;
  read: boolean;
  createdAt: any;
}

export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  text: string;
  createdAt: any;
}
