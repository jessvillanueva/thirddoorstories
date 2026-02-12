'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

export function Card({ children, className, onClick, href }: CardProps) {
  const baseStyles = 'bg-offwhite border border-[#E0E0E0] rounded-xl p-6 transition-all duration-200 ease-out';
  const interactiveStyles = 'hover:shadow-lg hover:scale-[1.02] cursor-pointer';
  
  const combinedClassName = cn(
    baseStyles,
    (onClick || href) && interactiveStyles,
    className
  );

  if (href) {
    return (
      <Link href={href} className={combinedClassName} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <div
        onClick={onClick}
        className={combinedClassName}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
      >
        {children}
      </div>
    );
  }

  return <div className={combinedClassName}>{children}</div>;
}

export default Card;