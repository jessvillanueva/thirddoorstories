'use client';

import { useState } from 'react';
import MapFilter from './mapfilter';
import MapEntryCard from './mapentrycard';

interface MapEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  geography: string;
  eligibility: string;
  applicationUrl: string;
  featured?: boolean;
}

interface MapClientProps {
  entries: MapEntry[];
}

export default function MapClient({ entries }: MapClientProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEntries = entries.filter((entry) => {
    const matchesCategory = activeCategory === 'All' || entry.category === activeCategory;
    const matchesSearch = entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         entry.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <MapFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {filteredEntries.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-text-secondary text-lg">
            No programs found. Try a different search or filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEntries.map((entry) => (
            <MapEntryCard key={entry.id} {...entry} />
          ))}
        </div>
      )}
    </>
  );
}
