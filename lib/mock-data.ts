import { Episode, Essay, MapEntry, CalendarItem } from '@/types/content';

export const episodes: Episode[] = [
  {
    slug: 'canadas-hidden-builder-underworld',
    title: "Canada's Hidden Builder Underworld",
    synopsis: "Vancouver's North House, Toronto's Cansbridge, Waterloo's Socratica demos, Calgary's 831 huddles—the hacker houses and communities that never make it into college brochures. But is staying in Canada enough?",
    description: "Vancouver's North House and The Syndicate. Waterloo's Socratica demos. Toronto's Cansbridge circle. Calgary's 831 huddles. The hacker houses, co-working spaces, and grassroots builder communities that never make it into college brochures – but is staying in Canada enough? Or should someone need to leave to go somewhere else like SF to make it?",
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=Canada%27s+Hidden+Builder+Underworld',
    video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: 'TBD',
    release_date: '2026-03-15',
    series: 'Season 1',
    path_type: 'Documentary Short',
    location: 'Vancouver, Toronto, Waterloo, Calgary',
    map_notes: [
      'North House and The Syndicate in Vancouver',
      'Socratica demo sessions in Waterloo',
      'Cansbridge community gatherings in Toronto',
      '831 huddles in Calgary'
    ],
    bts_notes: 'Filmed across four Canadian cities over two months. Access granted through existing Socratica and Cansbridge connections. Explores the tension between building locally vs. relocating to traditional tech hubs.',
    patreon_extras_url: 'https://patreon.com/thirddoorstories/posts/canada-extras',
    featured: true
  },
  {
    slug: 'what-a-1000-microgrant-actually-does-to-a-young-brain',
    title: "What a $1,000 Microgrant Actually Does to a Young Brain",
    synopsis: "Following a young builder who got a no-strings check from Emergent Ventures or 1517 Medici. Not life-changing money—life-changing permission.",
    description: "Following a young yet bright mind who got a no-strings check from Emergent Ventures or 1517 Medici. Not life-changing money, but rather life-changing permission. This is how a 'small' cash grant rewires someone's sense of what's allowed.",
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=What+a+$1000+Microgrant+Does',
    video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: 'TBD',
    release_date: '2026-04-01',
    series: 'Season 1',
    path_type: 'Deep Dive',
    location: 'TBD',
    map_notes: [
      'Emergent Ventures or 1517 Medici grant announcement',
      'First 90 days of building',
      'The psychological shift from permission seeker to builder'
    ],
    bts_notes: "Intimate portrait following a microgrant recipient's first 90 days post-grant. Documenting the psychological shift from 'permission seeker' to 'builder with backing.'",
    patreon_extras_url: 'https://patreon.com/thirddoorstories/posts/microgrant-brain-extras',
    featured: false
  },
  {
    slug: 'the-residency-inside-look',
    title: 'The Residency: What Happens When Ambitious Builders Live Together',
    synopsis: "Inside The Residency's Vancouver chapter—where young builders trade rent for accountability, community, and shipping velocity.",
    description: "An inside look at The Residency Vancouver, a home for ambitious builders. What happens when you put 8-12 builders under one roof with shared goals, resources, and accountability? This episode explores the daily rhythms, community dynamics, and what residents actually ship.",
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=The+Residency+Inside+Look',
    video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: 'TBD',
    release_date: '2026-05-01',
    series: 'Season 1',
    path_type: 'Documentary Short',
    location: 'Vancouver',
    map_notes: [
      'The Residency Vancouver house tour',
      'Daily standup rituals',
      'Shipping celebrations and demos',
      'Community dinner footage'
    ],
    bts_notes: 'Week-long embedded journalism at The Residency Vancouver. Daily vlogs, resident interviews, and documentation of shipping rituals.',
    patreon_extras_url: 'https://patreon.com/thirddoorstories/posts/residency-extras',
    featured: false
  }
];

export const essays: Essay[] = [
  {
    slug: 'the-third-door-map',
    title: "The Third Door Map: A Directory You Won't Find in College",
    description: 'A living database of microgrants, residencies, and communities that make alternative paths less mysterious',
    cover_image_url: 'https://placehold.co/1200x630/2B2B2B/D4A574?text=The+Third+Door+Map',
    body: `# The Third Door Map: A Directory You Won't Find in College

College counselors won't tell you about 1517 Fund. Career advisors won't mention Emergent Ventures. Your school's resource center probably doesn't know The Residency exists.

That's the gap this map fills.

## What This Is

This is a living directory of the infrastructure that makes Door 3 accessible:
- Microgrants that fund young builders without equity or control
- Residencies that provide housing and community for ambitious people
- Hacker houses where technical teams build together
- Fellowships that combine funding with networks
- Communities where builders meet, demo, and ship

## Why It Matters

Most people never take the third door because they don't know it exists. Or they think it's only for the "chosen few" with connections.

Reality: Most of these programs have open applications. Most are actively looking for people to fund and support. Most have rolling deadlines.

The barrier isn't access—it's awareness.

## How to Use This

Start by exploring what resonates:
- If you're under 18: look at Bagel Fund, Nautilus (if under 22)
- If you're considering dropping out: 1517 Fund, Thiel Fellowship
- If you need community: Socratica, Merge Club
- If you want to relocate: The Residency, FR8

Don't overthink it. Just apply. The opportunity cost of not trying is higher than you think.`,
    read_time: '4 min read',
    publish_date: '2026-02-01',
    topic_tags: ['Microgrants', 'Residencies', 'Alternative Education', 'Resources'],
    featured: true
  },
  {
    slug: 'why-microgrants-matter',
    title: 'Why Microgrants Matter More Than the Dollar Amount',
    description: "It's not about the $1,000 or $5,000. It's about what that check represents.",
    cover_image_url: 'https://placehold.co/1200x630/2B2B2B/D4A574?text=Why+Microgrants+Matter',
    body: `# Why Microgrants Matter More Than the Dollar Amount

A $1,000 grant isn't going to change your bank account. But it might change everything else.

## The Permission Problem

Most young people don't lack ideas or drive. They lack permission.

Permission to stop out of school. Permission to work on "unserious" projects. Permission to prioritize building over optimizing their resume.

When someone like Tyler Cowen (Emergent Ventures) or Danielle Strachman (1517 Fund) gives you money—no strings attached—they're not just funding your project. They're giving you permission to pursue it.

## The Signal

A microgrant is a signal. To yourself, to your family, to your network.

"Someone credible thinks this is worth doing."

That signal unlocks conversations, introductions, and opportunities that the money itself never could.

## Beyond the Check

The real value:
- Access to alumni networks full of builders on similar paths
- Credibility when talking to potential collaborators or customers
- Accountability to someone who believes in you
- Proof that taking the third door is a legitimate choice

The money runs out. The permission and network compound.

## What This Means for You

If you're waiting to have a "good enough" idea before applying to microgrants—stop. The application process itself is valuable. It forces you to articulate what you want to build and why.

And if you get funded? That $1,000 might be the cheapest and highest-ROI permission slip you ever get.`,
    read_time: '3 min read',
    publish_date: '2026-02-10',
    topic_tags: ['Microgrants', 'Builder Communities', 'Alternative Education', 'Permission'],
    featured: false
  }
];

export const mapEntries: MapEntry[] = [
  {
    id: '1517-fund',
    name: '1517 Fund',
    description: 'Grants for young people dropping out or skipping college to build projects',
    external_link: 'https://www.1517fund.com',
    category: 'Microgrant',
    geography: 'North America',
    eligibility: 'Under 25, not enrolled in 4-year degree',
    tags: ['microgrant', 'youth', 'dropout', 'college alternative', 'peter thiel']
  },
  {
    id: 'emergent-ventures',
    name: 'Emergent Ventures',
    description: 'Grants funding scalable, zero-to-one moonshot/technology ideas for intellects',
    external_link: 'https://www.mercatus.org/emergent-ventures',
    category: 'Microgrant',
    geography: 'Global (special branch in India)',
    eligibility: '13+ years old',
    tags: ['microgrant', 'tyler cowen', 'moonshots', 'global', 'fast applications']
  },
  {
    id: 'cansbridge-fellowship',
    name: 'Cansbridge Fellowship',
    description: "Fellowship for Canada's most promising leaders; 15 students intern in Asia and join lifelong community",
    external_link: 'https://www.cansbridgefellowship.com',
    category: 'Fellowship',
    geography: 'Canada',
    eligibility: 'Canadian university students',
    tags: ['fellowship', 'canada', 'asia', 'leadership', 'university']
  },
  {
    id: 'socratica',
    name: 'Socratica',
    description: 'Open collective of makers, artists, designers, engineers working on passion projects weekly',
    external_link: 'https://www.socratica.info/',
    category: 'Community',
    geography: '30+ nodes globally (Waterloo, NYC, Calgary, Vancouver)',
    eligibility: 'Usually Waterloo/university students',
    tags: ['community', 'demos', 'passion projects', 'global network', 'makers']
  },
  {
    id: 'cansbridge-scholars',
    name: 'Cansbridge Scholars',
    description: 'Program for 18-25 year olds teaching entrepreneurship and empathy in the age of AI',
    external_link: 'https://www.cansbridgescholars.com/',
    category: 'Program',
    geography: 'Canada',
    eligibility: '18-25 years old',
    tags: ['program', 'canada', 'entrepreneurship', 'ai', 'life skills']
  },
  {
    id: 'the-residency',
    name: 'The Residency',
    description: 'Homes for ambitious builders',
    external_link: 'https://www.livetheresidency.com/',
    category: 'Residency',
    geography: 'SF, NYC, London, Vienna, Berlin, Bangalore, Vancouver, Berkeley',
    eligibility: 'Applications accepted cohort-by-cohort',
    tags: ['residency', 'housing', 'builders', 'multi-city', 'community']
  },
  {
    id: 'bagel-fund',
    name: 'Bagel Fund',
    description: 'Microgrants for young builders working on scalable, zero-to-one ideas',
    external_link: 'https://bagel.fund/',
    category: 'Microgrant',
    geography: 'Global (except embargoed countries)',
    eligibility: 'Young builders, usually 14-18 years old',
    tags: ['microgrant', 'teenagers', 'young builders', 'global', 'moonshots']
  },
  {
    id: 'osv-fellowship',
    name: 'OSV Fellowship',
    description: 'Fellowship and grants for ambitious builders 18+ working on moonshot ideas',
    external_link: 'https://www.osv.llc/fellowships',
    category: 'Fellowship',
    geography: 'Global',
    eligibility: 'Ambitious builders 18+ years old',
    tags: ['fellowship', 'grant', 'builders', 'global', 'moonshots']
  },
  {
    id: 'merge-club',
    name: 'Merge Club',
    description: 'Community for microgrant recipients including 776, 1517 Medici, and Emergent Ventures',
    external_link: 'https://merge.club/',
    category: 'Community',
    geography: 'Global',
    eligibility: 'Previous microgrant recipients encouraged; visitors welcome',
    tags: ['community', 'microgrant recipients', 'network', 'alumni']
  },
  {
    id: 'nautilus',
    name: 'Nautilus',
    description: '3-month residency in SF for artists, coders, and young polymaths working on passion projects',
    external_link: 'https://nautilus.quest/',
    category: 'Residency',
    geography: 'SF (global applicants accepted)',
    eligibility: 'Under 22 years old',
    tags: ['residency', 'san francisco', 'artists', 'coders', 'polymaths', 'under 22']
  },
  {
    id: 'fr8',
    name: 'FR8',
    description: 'Three-month hacker house in Finland for technical builders',
    external_link: 'https://www.fr8.so/',
    category: 'Hacker House',
    geography: 'Finland',
    eligibility: 'Mostly 30 or under; technical builders; teams encouraged',
    tags: ['hacker house', 'finland', 'technical', 'teams', 'three months']
  },
  {
    id: 'thiel-fellowship',
    name: 'Thiel Fellowship',
    description: 'Two-year, $200,000 grant for young people building instead of going to college',
    external_link: 'https://thielfellowship.org/',
    category: 'Fellowship',
    geography: 'Global',
    eligibility: '22 or younger, no university degree',
    tags: ['fellowship', 'grant', '$200k', 'peter thiel', 'stop out', 'prestigious']
  }
];

export const calendarItems: CalendarItem[] = [
  {
    id: 'cal-001',
    title: "Canada's Hidden Builder Underworld",
    subject: 'Documentary exploring Canadian builder communities from Vancouver to Calgary',
    release_date: '2026-03-15',
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=Canada%27s+Hidden+Builder+Underworld',
    status: 'In Production'
  },
  {
    id: 'cal-002',
    title: "What a $1,000 Microgrant Actually Does to a Young Brain",
    subject: 'Deep dive on the psychological impact of no-strings microgrants',
    release_date: '2026-04-01',
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=What+a+$1000+Microgrant+Does',
    status: 'Upcoming'
  },
  {
    id: 'cal-003',
    title: 'The Residency: What Happens When Ambitious Builders Live Together',
    subject: "Inside look at The Residency Vancouver's builder house dynamics",
    release_date: '2026-05-01',
    thumbnail_url: 'https://placehold.co/1920x1080/2B2B2B/D4A574?text=The+Residency+Inside+Look',
    status: 'Upcoming'
  }
];