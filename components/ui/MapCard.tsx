interface MapCardProps {
  name: string;
  description: string;
  category: string;
  geography: string;
  externalUrl?: string;
}

export default function MapCard({
  name,
  description,
  category,
  geography,
  externalUrl,
}: MapCardProps) {
  return (
    <div className="rounded-card border border-border-subtle bg-surface p-5 transition-all duration-200 hover:border-border-strong hover:bg-surface-hover">
      <h3 className="mb-1.5 text-[17px] font-semibold">{name}</h3>
      <p className="mb-3 text-body-sm leading-relaxed text-text-secondary">
        {description}
      </p>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="inline-block rounded-full border border-[rgba(74,155,142,0.25)] bg-[rgba(74,155,142,0.15)] px-2.5 py-1 text-[11px] font-medium text-support">
          {category}
        </span>
        <span className="inline-block rounded-full border border-[rgba(212,165,116,0.2)] bg-[rgba(212,165,116,0.12)] px-2.5 py-1 text-[11px] font-medium text-gold">
          {geography}
        </span>
      </div>
      {externalUrl && (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] font-medium text-gold transition-colors hover:text-gold-dark"
        >
          Visit program →
        </a>
      )}
    </div>
  );
}
