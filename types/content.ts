export interface Episode {
  id: string;
  title: string;
  slug: string;
  synopsis: string;
  description: string;
  youtubeUrl: string;
  duration: string;
  publishedAt: string;
  thumbnailUrl?: string;
  series?: string;
  featured?: boolean;
  tags?: string[];
  btsNotes?: string;
  mapNotes?: string;
}

export interface Essay {
  id: string;
  title: string;
  slug: string;
  synopsis: string;
  content: string;
  publishedAt: string;
  readTime: string;
  featured?: boolean;
  tags?: string[];
}

export interface MapEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  geography: string;
  eligibility: string;
  applicationUrl: string;
  featured?: boolean;
}

export interface CalendarItem {
  id: string;
  title: string;
  type: 'episode' | 'essay' | 'event';
  date: string;
  description: string;
}
