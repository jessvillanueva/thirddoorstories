import { Episode, Essay, MapEntry, CalendarItem } from '@/types/content';

export const mockEpisodes: Episode[] = [
  {
    id: '1',
    title: 'Pilot: Finding the Third Door',
    slug: 'pilot',
    synopsis: 'The first episode exploring what happens when you take the unconventional path—through microgrants, residencies, and the hidden builder world.',
    description: 'In this pilot episode, we dive into the concept of the "third door" - the unconventional path that exists when you\'re willing to look beyond the default options. Through conversations with builders, founders, and creators who took alternative routes, we explore what it really means to forge your own path.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '24 min',
    publishedAt: '2026-01-15',
    thumbnailUrl: '',
    series: 'Series 1',
    featured: true,
    tags: ['microgrants', 'alternative-education', 'builders'],
    btsNotes: 'This episode was filmed over 3 months, interviewing 8 different builders across 4 cities. The biggest challenge was finding people willing to share their honest struggles, not just the highlight reel.',
    mapNotes: 'Programs mentioned: 1517 Fund, Emergent Ventures, The Residency, BuildSpace',
  },
  {
    id: '2',
    title: 'How 1517 Changed Everything',
    slug: '1517-fund',
    synopsis: 'Inside the microgrant that funds college dropouts building ambitious projects.',
    description: 'The 1517 Fund, founded by Danielle Strachman and Michael Gibson, gives $25k to young people who skip or stop out of college to build companies. We explore how this grant program has changed the landscape of alternative education.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '18 min',
    publishedAt: '2026-01-22',
    thumbnailUrl: '',
    series: 'Series 1',
    featured: false,
    tags: ['1517', 'microgrants', 'college-alternative'],
    btsNotes: 'Shot on location at 1517 HQ in San Francisco. The team was incredibly generous with their time and transparency.',
  },
  {
    id: '3',
    title: 'BuildSpace S5: What I Learned',
    slug: 'buildspace-s5',
    synopsis: 'Shipping projects with 1000+ builders in 6 weeks. Reflections on the experience.',
    description: 'BuildSpace runs 6-week cohorts where you build and ship projects alongside 1000+ other builders. I documented my experience in Season 5, including what worked, what didn\'t, and the surprising lessons about shipping in public.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '22 min',
    publishedAt: '2026-01-29',
    thumbnailUrl: '',
    series: 'Series 1',
    featured: false,
    tags: ['buildspace', 'shipping', 'community'],
  },
];

export const mockEssays: Essay[] = [
  {
    id: '1',
    title: 'The Residency Model',
    slug: 'residency-model',
    synopsis: 'Why living with other builders accelerates learning more than any course.',
    content: 'Essay content goes here...',
    publishedAt: '2026-02-01',
    readTime: '8 min',
    featured: true,
    tags: ['residencies', 'learning', 'community'],
  },
  {
    id: '2',
    title: 'Against the Default Path',
    slug: 'default-path',
    synopsis: 'Why the safest path is often the riskiest choice for young builders.',
    content: 'Essay content goes here...',
    publishedAt: '2026-02-05',
    readTime: '6 min',
    featured: false,
    tags: ['career', 'risk', 'advice'],
  },
];

export const mockMapEntries: MapEntry[] = [
  {
    id: '1',
    name: '1517 Fund',
    description: '$25k grant for young people who skip or stop out of college to build companies.',
    category: 'Microgrant',
    geography: 'United States',
    eligibility: 'Under 25, not enrolled in college',
    applicationUrl: 'https://www.1517fund.com',
    featured: true,
  },
  {
    id: '2',
    name: 'The Residency',
    description: 'Live and build with other creators for 3 months.',
    category: 'Residency',
    geography: 'San Francisco, CA',
    eligibility: '18-30, working on a project',
    applicationUrl: 'https://www.theresidency.com',
    featured: true,
  },
];

export const mockCalendarItems: CalendarItem[] = [
  {
    id: '1',
    title: 'Episode 4: The Map',
    type: 'episode',
    date: '2026-02-15',
    description: 'Complete guide to 50+ alternative programs.',
  },
  {
    id: '2',
    title: 'Essay: Why I Left TKS',
    type: 'essay',
    date: '2026-02-20',
    description: 'Reflections on 2 years in an alternative education program.',
  },
];
