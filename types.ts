

export interface NavLink {
  name: string;
  href: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
}
