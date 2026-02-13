import { Episode, Essay, MapEntry, CalendarItem } from '@/types/content';

export const mockEpisodes: Episode[] = [
  {
    id: '1',
    title: 'Pilot: Finding the Third Door',
    slug: 'pilot',
    synopsis: 'The first episode exploring unconventional paths through microgrants and residencies.',
    description: 'In this pilot episode, we dive into the concept of the "third door" - the unconventional path that exists when you\'re willing to look beyond the default options.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '24 min',
    publishedAt: '2026-01-15',
    thumbnailUrl: 'https://placehold.co/1280x720/2B2B2B/D4A574?text=Finding+the+Third+Door',
    series: 'Series 1',
    featured: true,
    tags: ['microgrants', 'alternative-education', 'builders'],
    btsNotes: 'This episode was filmed over 3 months, interviewing 8 different builders across 4 cities.',
    mapNotes: 'Programs mentioned: 1517 Fund, Emergent Ventures, The Residency, BuildSpace',
  },
  {
    id: '2',
    title: 'How 1517 Changed Everything',
    slug: '1517-fund',
    synopsis: 'Inside the microgrant that funds college dropouts building ambitious projects.',
    description: 'The 1517 Fund gives $25k to young people who skip or stop out of college to build companies.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '18 min',
    publishedAt: '2026-01-22',
    thumbnailUrl: 'https://placehold.co/1280x720/2B2B2B/D4A574?text=1517+Fund',
    series: 'Series 1',
    featured: false,
    tags: ['1517', 'microgrants', 'college-alternative'],
    btsNotes: 'Shot on location at 1517 HQ in San Francisco.',
  },
  {
    id: '3',
    title: 'BuildSpace S5: What I Learned',
    slug: 'buildspace-s5',
    synopsis: 'Shipping projects with 1000+ builders in 6 weeks.',
    description: 'BuildSpace runs 6-week cohorts where you build and ship projects alongside 1000+ other builders.',
    youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '22 min',
    publishedAt: '2026-01-29',
    thumbnailUrl: 'https://placehold.co/1280x720/2B2B2B/D4A574?text=BuildSpace',
    series: 'Series 1',
    featured: false,
    tags: ['buildspace', 'shipping', 'community'],
  },
];

export const mockEssays: Essay[] = [
  {
    id: 'against-the-default-path',
    slug: 'against-the-default-path',
    title: 'Against the Default Path',
    description: 'Why the safest path is often the riskiest choice.',
    publishedAt: '2026-01-15T00:00:00Z',
    featured: true,
    coverImageUrl: 'https://placehold.co/1200x630/F5F5F0/2B2B2B?text=Against+the+Default+Path',
    body: `The default path feels safe because everyone else is on it. But that's exactly what makes it risky.

## The Illusion of Safety

When you're 18 and everyone tells you to get a degree, work at a good company, and climb the ladder—it feels like insurance. You're doing what works. You're following the map.

But here's what they don't tell you: **the map is outdated**.

The corporate ladder is getting crowded. The "safe" degree costs $200k+ and guarantees nothing.`,
    readTime: '8 min read',
    tags: ['Alternative Education', 'Path Design', 'Decision Making'],
  },
  {
    id: 'how-residencies-work',
    slug: 'how-residencies-work',
    title: 'How Residencies Actually Work',
    description: 'Inside the residency model.',
    publishedAt: '2026-01-08T00:00:00Z',
    featured: false,
    coverImageUrl: 'https://placehold.co/1200x630/F5F5F0/2B2B2B?text=How+Residencies+Work',
    body: `Residencies are what happens when you take the best parts of college (living with smart people) and remove the worst parts (lectures, grades, tuition).

## The Model

Most residencies work like this: **3-12 months. One house. 10-30 builders.**`,
    readTime: '6 min read',
    tags: ['Residencies', 'Community', 'Alternative Education'],
  },
  {
    id: 'microgrant-playbook',
    slug: 'microgrant-playbook',
    title: 'The Microgrant Playbook',
    description: 'How to find and win funding.',
    publishedAt: '2025-12-20T00:00:00Z',
    featured: false,
    coverImageUrl: 'https://placehold.co/1200x630/F5F5F0/2B2B2B?text=Microgrant+Playbook',
    body: `Microgrants are small ($500-$10k) no-strings-attached grants for young builders. No equity. No boss. Just: here's money, go build.

## Why Microgrants Exist

Traditional funding doesn't work for 18-year-olds with ideas.`,
    readTime: '7 min read',
    tags: ['Microgrants', 'Funding', 'Guide'],
  },
];

export const mockMapEntries: MapEntry[] = [
  {
    id: '1',
    name: '1517 Fund',
    description: '$25k grant for young people who skip or stop out of college.',
    category: 'Microgrant',
    geography: 'United States',
    eligibility: 'Under 25, not enrolled in college',
    applicationUrl: 'https://www.1517fund.com',
  },
  {
    id: '2',
    name: 'The Residency',
    description: 'Live and build with other creators for 3 months in San Francisco.',
    category: 'Residency',
    geography: 'San Francisco, CA',
    eligibility: '18-30, working on a project',
    applicationUrl: 'https://www.theresidency.com',
  },
];

export const mockCalendarItems: CalendarItem[] = [
  {
    id: '1',
    title: 'Episode 4: The Map',
    type: 'episode',
    date: '2026-02-15',
  },
  {
    id: '2',
    title: 'Essay: Why I Left TKS',
    type: 'essay',
    date: '2026-02-20',
  },
];
