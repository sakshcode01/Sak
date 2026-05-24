export type AccentColor = 'mono' | 'cyan' | 'purple' | 'emerald';

export interface UserSession {
  email: string;
  name: string;
  avatar: string;
  role: string;
  joinDate: string;
}

export type AuthTab = 'login' | 'register' | 'forgot';
