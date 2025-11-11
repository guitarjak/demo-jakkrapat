import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
  url?: string;
  description?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.FC<any>;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export type WindowId = 'about' | 'projects' | 'resources' | 'contact' | 'chat';

export interface WindowState {
  id: WindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  zIndex: number;
}
