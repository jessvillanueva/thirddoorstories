export default function Footer() {
  return (
    <footer className="flex flex-col items-start gap-2 border-t border-border-subtle py-6 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[11px] text-text-tertiary">
        © 2026 Third Door Stories. Independent media for builders.
      </span>
      <a
        href="mailto:jess@thirddoorstories.com"
        className="text-[11px] text-text-tertiary/70 transition-colors hover:text-gold no-underline"
      >
        jess@thirddoorstories.com
      </a>
    </footer>
  );
}
