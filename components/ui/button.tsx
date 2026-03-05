// components/ui/button.tsx
import Link, { LinkProps } from 'next/link';
import clsx from 'clsx';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ButtonAsButton = BaseButtonProps &
  ComponentPropsWithoutRef<'button'> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<ComponentPropsWithoutRef<'a'>, 'href'> &
  LinkProps & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-primary text-background hover:bg-primary/90 focus-visible:outline-primary',
  secondary:
    'border border-border text-text-primary bg-background hover:bg-offwhite focus-visible:outline-primary',
  ghost:
    'text-text-secondary hover:bg-offwhite focus-visible:outline-primary',
};

const sizeClasses: Record<Size, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base', // good mobile tap height
};

function getButtonClassName(
  { variant = 'primary', size = 'md', className }: Partial<BaseButtonProps>,
  extra?: string
) {
  return clsx(
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    extra,
    className
  );
}

export default function Button(props: ButtonProps) {
  if ('href' in props && props.href) {
    const { href, children, variant, size, className, ...rest } = props;

    return (
      <Link
        href={href}
        className={getButtonClassName(
          { variant, size, className },
          'no-underline'
        )}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const {
    children,
    variant,
    size,
    className,
    type = 'button',
    ...rest
  } = props as ButtonAsButton;

  return (
    <button
      type={type}
      className={getButtonClassName({ variant, size, className })}
      {...rest}
    >
      {children}
    </button>
  );
}
