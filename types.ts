
export interface MenuItem {
  name: string;
  price: string;
}

export interface MenuSection {
  title: string;
  icon?: string;
  items: MenuItem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
