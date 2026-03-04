// components/ui/empty-state.tsx
import { ReactNode } from 'react';
import { Heading, Body, Caption } from '@/components/ui/typography';
import Button from '@/components/ui/button';
import clsx from 'clsx';

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  actionOnClick?: () => void;
  icon?: ReactNode;
  variant?: 'default' | 'subtle';
  className?: string;
  children?: ReactNode;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  actionOnClick,
  icon,
  variant = 'default',
  className,
  children,
}: EmptyStateProps) {
  const isSubtle = variant === 'subtle';

  return (
    <section
      aria-label={title}
      className={clsx(
        'w-full rounded-xl border border-dashed flex flex-col items-center justify-center text-center px-6 py-12 gap-4',
        isSubtle
          ? 'border-border/60 bg-offwhite/60'
          : 'border-border bg-offwhite',
        className
      )}
    >
      {icon && (
        <div className="mb-2 text-3xl" aria-hidden="true">
          {icon}
        </div>
      )}

      <Heading level={3} className="mb-1">
        {title}
      </Heading>

      {description && (
        <Body className="text-text-secondary max-w-md mx-auto">
          {description}
        </Body>
      )}

      {children}

      {(actionLabel && (actionHref || actionOnClick)) && (
        <div className="mt-4">
          <Button
            href={actionHref}
            onClick={actionOnClick}
            variant="primary"
            size="md"
          >
            {actionLabel}
          </Button>
        </div>
      )}

      {isSubtle && (
        <Caption className="text-text-secondary/80 mt-2">
          You&apos;ll see content here once there&apos;s something to show.
        </Caption>
      )}
    </section>
  );
}
