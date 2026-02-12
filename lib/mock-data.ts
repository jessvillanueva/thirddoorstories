import { Episode, Essay, MapEntry, CalendarItem } from '@/types/content';

export const mockEpisodes: Episode[] = [
  {
    slug: 'from-dropout-to-medici-grant',
    title: 'From College Dropout to 1517 Medici Grant',
    synopsis: 'How Sarah left Stanford to build climate tech—and got funded to do it',
    description: 'Sarah Chen was three semesters into her Computer Science degree at Stanford when she realized the traditional path wasn\'t for her. Instead of graduating, she applied for the 1517 Medici Grant and used it to bootstrap her climate tech startup. This is her story of taking the third door.',
    thumbnail_url: '/images/episodes/medici-grant-thumb.jpg',
    video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    duration: '24:15',
    release_date: '2024-11-15',
    series: 'Third Door Paths',
    path_type: 'Interview',
    location: 'San Francisco, CA',
    map_notes: [
      'Filmed at 1517 Fund office in SOMA',
      'Visited Sarah\'s workspace at Runway coworking',
      'Coffee meeting at Sightglass'
    ],
    bts_notes: 'Sarah\'s energy was incredible. We ended up filming for 4 hours because she had so many insights about the grant application process. The hardest part was narrowing down which stories to include.',
    patreon_extras_url: 'https://patreon.com/thirddoorstories/posts/medici-extras',
    featured: true
  },
  {
    slug: 'building-without-a-degree',
    title: 'Building a $2M ARR SaaS Without a Degree',
    synopsis: 'The self-taught developer who turned side projects into a thriving business',
    description: 'Marcus never went to college. At 19, he was working at a coffee shop and teaching himself to code at night. Five years later, his SaaS product serves over 500 companies and generates $2M in annual recurring revenue. We dive deep into how he learned, built, and scaled—all without the traditional credentials.',
    thumbnail_url: '/images/episodes/building-without-degree-thumb.jpg',
    video_url: 'https://www.youtube.com/watch?v=xvFZjo5PgG0',
    duration: '32:48',
    release_date: '2024-10-22',
    series: 'Third Door Paths',
    path_type: 'Deep Dive',
    location: 'Austin, TX',
    map_notes: [
      'Marcus\'s home office setup',
      'Local coffee shop where he learned to code',
      'Downtown Austin skyline shots'
    ],
    bts_notes: 'Marcus was incredibly transparent about his revenue numbers and early struggles. We spent a whole afternoon going through his original notebooks from when he was first learning JavaScript.',
    patreon_extras_url: 'https://patreon.com/thirddoorstories/posts/marcus-extras'
  },
  {
    slug: 'the-residency-experience',
    title: 'Inside The Residency: 3 Months That Changed Everything',
    synopsis: 'What happens when you give young builders space, time, and community',
    description: 'The Residency brings together 20 ambitious young people for three months of building, learning, and exploring in San Francisco. We followed three residents through their entire journey—from arrival to demo day—to understand what makes this model so powerful for people taking unconventional paths.',
    thumbnail_url: '/images/episodes/residency-experience-thumb.jpg',
    video_url: 'https://www.youtube.com/watch?v=9bZkp7q19f0',
    duration: '41:20',
    release_date: '2024-09-08',
    series: 'Programs & Places',
    path_type: 'Documentary Short',
    location: 'San Francisco, CA',
    map_notes: [
      'The Residency house in Inner Sunset',
      'Weekly dinner locations around SF',
      'Demo day at The Battery'
    ],
    bts_notes: 'This was our most ambitious project yet. We embedded with the cohort for two weeks and conducted over 15 interviews. The community energy was unlike anything I\'ve experienced.'
  }
];

export const mockEssays: Essay[] = [
  {
    slug: 'why-the-third-door-matters',
    title: 'Why the Third Door Matters Now More Than Ever',
    description: 'In a world optimizing for legibility, the unconventional path is becoming the most rational choice',
    cover_image_url: '/images/essays/third-door-matters-cover.jpg',
    body: `# Why the Third Door Matters Now More Than Ever

There's a concept in Alex Banayan's book that resonates deeply with what we're documenting: when everyone is waiting in the same line, there's always a third door.

The first door is the traditional path: college, internship, corporate ladder. The second door is for the privileged few—legacy admits, trust fund kids, those born with connections.

But the third door? That's for everyone else who's willing to do the work, think differently, and create their own opportunities.

## The Credential Inflation Crisis

College degrees used to mean something. Now they're table stakes. Master's degrees are the new bachelor's. The goalposts keep moving, and the debt keeps piling up.

Meanwhile, the internet has democratized learning in ways our institutions haven't caught up with. You can learn more practical skills from a $50 online course than from a $50,000 semester.

## The Rise of Alternative Paths

We're seeing an explosion of third door opportunities:

- Microgrants like 1517 and Emergent Ventures funding young builders
- Residencies providing space and community without institutional overhead
- Hacker houses where people build products together
- Online communities replacing campus networks

These aren't just alternatives—they're often better suited to how people actually learn and build today.

## What We're Documenting

Third Door Stories exists to make these paths more visible. Every episode, every essay, every map entry is proof that there are viable alternatives to the default path.

Not everyone needs to drop out. Not everyone needs a grant. But everyone deserves to know their options.

The third door is always there. We're just helping people find it.`,
    read_time: '5 min read',
    publish_date: '2024-11-01',
    topic_tags: ['Education', 'Alternative Paths', 'Philosophy'],
    featured: true
  },
  {
    slug: 'the-microgrant-landscape-2024',
    title: 'The Microgrant Landscape in 2024: A Complete Guide',
    description: 'Everything you need to know about microgrants for young builders and dropouts',
    cover_image_url: '/images/essays/microgrant-landscape-cover.jpg',
    body: `# The Microgrant Landscape in 2024: A Complete Guide

Microgrants have emerged as one of the most powerful tools for young people taking unconventional paths. Here's what you need to know.

## What Are Microgrants?

Microgrants are small funding amounts ($1,000-$100,000) given to individuals or small teams, typically with minimal strings attached. Unlike traditional grants or VC funding, they prioritize giving young people resources to explore, learn, and build.

## Major Players

**1517 Fund** - The OG. Started by Danielle Strachman and Michael Gibson to support people under 23 who've stopped out of school. Grants range from $5,000 to $100,000.

**Emergent Ventures** - Tyler Cowen's grant program at the Mercatus Center. More flexible on age and education status. Known for fast decisions.

**Thiel Fellowship** - The famous one. $100,000 to stop out of school and build something. Highly competitive but life-changing for recipients.

## How to Apply

The secret? Just apply. Most people disqualify themselves before even trying. The worst that happens is a no.

Focus on:
- What you want to build/explore
- Why you specifically should do this
- What you'll do with the funding

Skip the formal business plan. These programs want to fund people, not polished pitches.

## Beyond the Money

The real value isn't the cash—it's the network, credibility, and permission to pursue your path. Alumni communities from these programs are incredibly valuable.

## Next Steps

Check our map for a full list of available microgrants. Applications are usually rolling, so start now.

The opportunity cost of not applying is higher than you think.`,
    read_time: '8 min read',
    publish_date: '2024-10-15',
    topic_tags: ['Microgrants', 'Funding', 'Resources', 'Guide']
  }
];

export const mockMapEntries: MapEntry[] = [
  {
    id: '1517-fund',
    name: '1517 Fund',
    description: 'Venture capital fund and grant program for young people who have stopped out of traditional education to pursue their own path. Offers Medici Project grants and early-stage investments.',
    external_link: 'https://www.1517fund.com',
    category: 'Microgrant',
    geography: 'Global (preference for US-based)',
    eligibility: 'Under 23, stopped out of traditional school',
    tags: ['Microgrant', 'VC', 'Thiel Fellowship Adjacent', 'Peter Thiel']
  },
  {
    id: 'emergent-ventures',
    name: 'Emergent Ventures',
    description: 'Grant program led by economist Tyler Cowen at the Mercatus Center. Supports innovative projects and people with "stubborn optimism." Known for fast decision-making and flexible criteria.',
    external_link: 'https://www.mercatus.org/emergent-ventures',
    category: 'Microgrant',
    geography: 'Global',
    eligibility: 'Open to all ages and backgrounds',
    tags: ['Microgrant', 'Tyler Cowen', 'Fast Applications', 'Flexible']
  },
  {
    id: 'the-residency',
    name: 'The Residency',
    description: 'Three-month program in San Francisco for ambitious young people to build, learn, and explore. Provides housing, community, and weekly programming. No formal curriculum—just space to pursue your projects.',
    external_link: 'https://www.theresidency.com',
    category: 'Residency',
    geography: 'San Francisco, CA',
    eligibility: '18-25, working on projects or exploring new paths',
    tags: ['Residency', 'San Francisco', 'Community', 'Project-Based']
  },
  {
    id: 'buildspace',
    name: 'Buildspace',
    description: 'Online community and program where people build projects together. Known for "nights & weekends" program and strong community of builders. Free to join.',
    external_link: 'https://buildspace.so',
    category: 'Program',
    geography: 'Online (Global)',
    eligibility: 'Open to anyone willing to build',
    tags: ['Online', 'Community', 'Web3', 'Building in Public', 'Free']
  },
  {
    id: 'fr8',
    name: 'FR8',
    description: 'Network of hacker houses and builder residencies across multiple cities. Provides affordable housing and community for people working on startups and creative projects.',
    external_link: 'https://www.fr8.network',
    category: 'Hacker House',
    geography: 'Multiple cities (SF, NYC, Austin)',
    eligibility: 'Working on a project, willing to contribute to community',
    tags: ['Hacker House', 'Coliving', 'Startups', 'Multi-city']
  },
  {
    id: 'socratica',
    name: 'Socratica',
    description: 'Reading and discussion-based community focused on deep learning outside traditional academia. Runs cohort-based programs and local chapters.',
    external_link: 'https://www.socratica.info',
    category: 'Program',
    geography: 'Multiple cities + Online',
    eligibility: 'Interest in intellectual exploration',
    tags: ['Reading', 'Philosophy', 'Community', 'Discussion-Based']
  },
  {
    id: 'thiel-fellowship',
    name: 'Thiel Fellowship',
    description: 'The original stop-out grant. $100,000 over two years to skip or stop college and build something new. Highly competitive with strong alumni network.',
    external_link: 'https://thielfellowship.org',
    category: 'Microgrant',
    geography: 'Global',
    eligibility: 'Under 23, willing to stop out of school',
    tags: ['Microgrant', 'Peter Thiel', 'Prestigious', 'Two-Year Program']
  },
  {
    id: 'south-park-commons',
    name: 'South Park Commons',
    description: 'Community for people in transition—between jobs, exploring new ideas, or starting companies. Provides workspace, funding, and community in San Francisco.',
    external_link: 'https://www.southparkcommons.com',
    category: 'Residency',
    geography: 'San Francisco, CA',
    eligibility: 'Experienced builders/operators exploring what\'s next',
    tags: ['San Francisco', 'Exploration', 'Founders', 'Community']
  },
  {
    id: 'on-deck',
    name: 'On Deck',
    description: 'Network of fellowship programs for founders, writers, angels, and more. Combines online programming with strong peer networks. Various programs including ODF (Founders).',
    external_link: 'https://www.beondeck.com',
    category: 'Program',
    geography: 'Online (Global)',
    eligibility: 'Varies by program',
    tags: ['Online', 'Fellowship', 'Networking', 'Multiple Tracks']
  },
  {
    id: 'zfellows',
    name: 'Z Fellows',
    description: 'Gap year fellowship for high school students. Combines online learning with real-world projects and mentorship. Alternative to going straight to college.',
    external_link: 'https://www.zfellows.com',
    category: 'Program',
    geography: 'Online (Global)',
    eligibility: 'High school age, interested in gap year',
    tags: ['Gap Year', 'High School', 'Online', 'Mentorship']
  }
];

export const mockCalendarItems: CalendarItem[] = [
  {
    id: 'cal-001',
    title: 'The Hacker House Movement',
    subject: 'Documentary exploring the rise of coliving spaces for builders',
    release_date: '2024-12-15',
    thumbnail_url: '/images/calendar/hacker-house-thumb.jpg',
    status: 'In Production'
  },
  {
    id: 'cal-002',
    title: 'Interview: Founder of Emergent Ventures',
    subject: 'Deep dive with Tyler Cowen on microgrants and talent',
    release_date: '2025-01-08',
    status: 'Upcoming'
  },
  {
    id: 'cal-003',
    title: 'Self-Taught to Series A',
    subject: 'Following three self-taught founders through their fundraising journey',
    release_date: '2025-01-22',
    thumbnail_url: '/images/calendar/series-a-thumb.jpg',
    status: 'Upcoming'
  }
];