interface VideoCardProps {
  embedUrl?: string;
  label?: string;
  caption?: string;
}

export default function VideoCard({ embedUrl, label, caption }: VideoCardProps) {
  return (
    <div>
      {(label || caption) && (
        <div className="mb-3 flex items-center justify-between">
          {label && (
            <p className="text-overline font-medium uppercase text-gold tracking-[0.28em]">
              {label}
            </p>
          )}
          {caption && (
            <p className="text-body-sm text-text-tertiary">{caption}</p>
          )}
        </div>
      )}
      <div className="relative aspect-video w-full overflow-hidden rounded-card border border-border-subtle bg-black shadow-video">
        {embedUrl ? (
          <iframe
            src={embedUrl}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-text-tertiary">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 bg-white/10">
              <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
                <path d="M18 11L0 22V0L18 11Z" fill="rgba(255,255,255,0.7)" />
              </svg>
            </div>
            <span className="text-body-sm">Video embed</span>
          </div>
        )}
      </div>
    </div>
  );
}
