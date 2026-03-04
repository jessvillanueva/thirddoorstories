import { Episode, Essay } from '@/types/content';

interface Schema {
  '@context': string;
  '@type': string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export function generateOrganizationSchema(): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Third Door Stories',
    description:
      'Documentary series about unconventional career paths, microgrants, and residencies for builders questioning traditional education.',
    url: 'https://thirddoorstories.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://thirddoorstories.com/logo.png',
      width: 512,
      height: 512,
    },
    foundingDate: '2025',
    founder: {
      '@type': 'Person',
      name: 'Jess Villanueva',
    },
    sameAs: [
      'https://youtube.com/@thirddoorstories',
      'https://x.com/thirddoorstories',
      'https://linkedin.com/company/thirddoorstories',
      'https://patreon.com/thirddoorstories',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'jess@thirddoorstories.com',
      contactType: 'Creator Support',
      availableLanguage: ['English'],
    },
  };
}

export function generateVideoSchema(episode: Episode): Schema {
  const getYouTubeId = (value: string): string => {
    const match = value.match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/
    );
    return match ? match[1] : value;
  };

  const rawUrl =
    (episode as unknown as { videoUrl?: string }).videoUrl ??
    (episode as unknown as { youtubeId?: string }).youtubeId ??
    '';

  const videoId = rawUrl ? getYouTubeId(rawUrl) : '';
  const watchUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : undefined;
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${videoId}`
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: episode.title,
    description: episode.description,
    thumbnailUrl: episode.thumbnailUrl,
    uploadDate: episode.publishedAt,
    duration: episode.duration,
    contentUrl: watchUrl,
    embedUrl,
    publisher: {
      '@type': 'Organization',
      name: 'Third Door Stories',
      logo: {
        '@type': 'ImageObject',
        url: 'https://thirddoorstories.com/logo.png',
      },
    },
    creator: {
      '@type': 'Person',
      name: 'Jess Villanueva',
    },
  };
}

export function generateArticleSchema(essay: Essay): Schema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: essay.title,
    description: essay.description,
    image: essay.coverImageUrl,
    datePublished: essay.publishedAt,
    author: {
      '@type': 'Person',
      name: 'Jess Villanueva',
      url: 'https://thirddoorstories.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Third Door Stories',
      logo: {
        '@type': 'ImageObject',
        url: 'https://thirddoorstories.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://thirddoorstories.com/essays/${essay.slug}`,
    },
  };
}
