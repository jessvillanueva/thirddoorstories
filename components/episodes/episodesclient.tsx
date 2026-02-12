'use client';

import { useState } from 'react';
import FilterBar from './filterbar';
import EpisodeCard from './episodecard';

interface Episode {
  title: string;
  synopsis: string;
  duration: string;
  slug: string;
  series?: string;
  thumbnailUrl?: string;
}

interface EpisodesClientProps {
  episodes: Episode[];
}

export default function EpisodesClient({ episodes }: EpisodesClientProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredEpisodes = activeFilter === 'All'
    ? episodes
    : episodes.filter(ep => ep.series === activeFilter);

  return (
    <>
      <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      {filteredEpisodes.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-text-secondary text-lg">
            No episodes found in this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEpisodes.map((episode, index) => (
            <EpisodeCard key={index} {...episode} />
          ))}
        </div>
      )}
    </>
  );
}
