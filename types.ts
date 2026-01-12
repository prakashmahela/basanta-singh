
// Added React import to fix the namespace error
import React from 'react';

export interface Initiative {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  accent?: string;
}

export interface Achievement {
  id: string;
  label: string;
  value: string;
  suffix: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  tag: string;
  accent?: string;
}
