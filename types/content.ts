export interface Episode {
  slug: string;
  title: string;
  synopsis: string;
  description: string;
  thumbnail_url: string;
  video_url: string;
  duration: string;
  release_date: string;
  series: string;
  path_type: 'Interview' | 'Deep Dive' | 'Documentary Short';
  location: string;
  map_notes: string[];
  bts_notes: string;
  patreon_extras_url?: string;
  featured?: boolean;
}

export interface Essay {
  slug: string;
  title: string;
  description: string;
  cover_image_url: string;
  body: string;
  read_time: string;
  publish_date: string;
  topic_tags: string[];
  featured?: boolean;
}

export interface MapEntry {
  id: string;
  name: string;
  description: string;
  external_link: string;
  category: 'Microgrant' | 'Residency' | 'Hacker House' | 'Program' | 'Fellowship' | 'Community';
  geography: string;
  eligibility: string;
  tags: string[];
}

export interface CalendarItem {
  id: string;
  title: string;
  subject: string;
  release_date: string;
  thumbnail_url?: string;
  status: 'Upcoming' | 'In Production' | 'Released';
}