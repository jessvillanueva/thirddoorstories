'use client';

import { useState } from 'react';

interface YouTubeEmbedProps {
  videoUrl: string;
  title: string;
}

export default function YouTubeEmbed({ videoUrl, title }: YouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // Extract video ID from URL
  const getVideoId = (url: string): string | null => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getVideoId(videoUrl);

  if (!videoId) {
    return (
      <div className="bg-charcoal text-offwhite p-8 rounded-lg text-center">
        Invalid YouTube URL
      </div>
    );
  }

  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
      {!isLoaded ? (
        // Thumbnail with play button (loads fast)
        <button
          onClick={() => setIsLoaded(true)}
          className="absolute inset-0 w-full h-full cursor-pointer group"
          aria-label="Play video"
        >
          <img
            src={thumbnailUrl}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all flex items-center justify-center rounded-lg">
            <svg
              className="w-20 h-20 text-white group-hover:scale-110 transition-transform"
              fill="currentColor"
              viewBox="0 0 84 84"
            >
              <circle cx="42" cy="42" r="42" fill="rgba(255,0,0,0.8)" />
              <path d="M55 42L35 52V32z" fill="white" />
            </svg>
          </div>
        </button>
      ) : (
        // Actual iframe (loads only after click)
        <iframe
          className="absolute inset-0 w-full h-full rounded-lg"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  );
}
