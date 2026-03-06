import Link from "next/link";

interface EpisodeCardProps {
  href: string;
  season?: string;
  duration?: string;
  title: string;
  description: string;
  thumbnailUrl?: string;
}

export default function EpisodeCard({
  href,
  season,
  duration,
  title,
  description,
  thumbnailUrl,
}: EpisodeCardProps) {
  return (
    <Link
      href={href}
      className="group block overflow-hidden rounded-card border border-border-subtle bg-surface no-underline transition-all duration-250 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-card"
    >
      <div className="relative aspect-video bg-[#1a1a1a]">
        {thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt={title}
            className="h-full w-full object-cover opacity-80"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/20 bg-white/10">
            <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
              <path d="M14 8L0 16V0L14 8Z" fill="rgba(255,255,255,0.7)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          {season && <span className="text-[11px] text-text-tertiary">{season}</span>}
          {season && duration && <span className="text-[11px] text-text-tertiary">·</span>}
          {duration && <span className="text-[11px] text-text-tertiary">{duration}</span>}
        </div>
        <h3 className="mb-1.5 text-[16px] font-semibold leading-snug text-text-primary transition-colors duration-200 group-hover:text-gold">
          {title}
        </h3>
        <p className="line-clamp-2 text-[13px] leading-snug text-text-secondary">
          {description}
        </p>
      </div>
    </Link>
  );
}
