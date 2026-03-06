"use client";

interface FilterBarProps {
  filters: string[];
  active: string;
  onChange: (filter: string) => void;
}

export default function FilterBar({ filters, active, onChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={
            f === active
              ? "rounded-full bg-gold px-4 py-2 text-[13px] font-medium text-canvas border border-gold transition-all"
              : "rounded-full border border-border-subtle bg-transparent px-4 py-2 text-[13px] font-medium text-text-secondary transition-all hover:border-border-strong hover:text-text-primary"
          }
        >
          {f}
        </button>
      ))}
    </div>
  );
}
