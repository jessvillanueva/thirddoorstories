// components/ui/loading-spinner.tsx
export default function LoadingSpinner() {
  return (
    <div
      className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"
      aria-hidden="true"
    />
  );
}
