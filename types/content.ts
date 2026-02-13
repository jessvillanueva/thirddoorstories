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
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  featured?: boolean;
  coverImageUrl: string;
  body: string;
  readTime: string;
  tags: string[];
}

export interface MapEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  geography: string;
  eligibility: string;
  applicationUrl: string;
}

export interface CalendarItem {
  id: string;
  title: string;
  type: string;
  date: string;
}
