'use client';

interface MapFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function MapFilter({
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
}: MapFilterProps) {
  const categories = ['All', 'Microgrant', 'Residency', 'Fellowship', 'Accelerator'];

  return (
    <div className="space-y-4 mb-8">
      {/* Search */}
      <div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search programs..."
          className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-gold focus:outline-none text-base"
          aria-label="Search programs"
        />
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`
              px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all
              ${activeCategory === category
                ? 'bg-gold text-charcoal'
                : 'bg-offwhite text-text-secondary hover:text-charcoal hover:bg-border'
              }
            `}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
