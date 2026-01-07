import React from 'react';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  // Fixed: Added React import to resolve the React namespace for ReactNode
  icon: React.ReactNode;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SuccessStory {
  company: string;
  logo: string;
  quote: string;
  author: string;
}
