'use client';

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  const filters = ['All', 'Series 1', 'Series 2', 'Standalone'];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 mb-8 border-b border-border">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`
            px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
            ${activeFilter === filter
              ? 'bg-gold text-charcoal'
              : 'bg-transparent text-text-secondary hover:text-charcoal hover:bg-offwhite'
            }
          `}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
