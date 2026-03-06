import Link from "next/link";

interface EssayCardProps {
  href: string;
  readTime: string;
  title: string;
  thesis: string;
}

export default function EssayCard({
  href,
  readTime,
  title,
  thesis,
}: EssayCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-card border border-border-subtle bg-surface p-5 no-underline transition-all duration-200 hover:border-border-strong hover:bg-surface-hover"
    >
      <p className="mb-2 text-[11px] text-text-tertiary">{readTime}</p>
      <h3 className="mb-2 text-[15px] font-semibold leading-snug text-text-primary transition-colors duration-200 group-hover:text-gold">
        {title}
      </h3>
      <p className="text-[13px] leading-relaxed text-text-secondary">
        {thesis}
      </p>
      <p className="mt-4 text-[11px] font-medium text-gold">Read essay →</p>
    </Link>
  );
}
