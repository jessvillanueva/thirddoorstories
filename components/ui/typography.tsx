import { cn } from '@/lib/utils';
import { createElement } from 'react';

interface HeadingProps {
  children: React.ReactNode;
  level: 1 | 2 | 3;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  className?: string;
}

export function Heading({ children, level, as, className }: HeadingProps) {
  const element = as || `h${level}`;
  
  const levelStyles = {
    1: 'text-[32px] md:text-[48px] leading-[1.1]',
    2: 'text-[28px] md:text-[36px] leading-[1.15]',
    3: 'text-[20px] md:text-[24px] leading-[1.2]',
  };
  
  const combinedClassName = cn(
    'font-bold text-charcoal',
    levelStyles[level],
    className
  );

  return createElement(element, { className: combinedClassName }, children);
}

interface BodyProps {
  children: React.ReactNode;
  className?: string;
}

export function Body({ children, className }: BodyProps) {
  return (
    <p className={cn('text-base md:text-lg text-text-primary leading-[1.6]', className)}>
      {children}
    </p>
  );
}

interface CaptionProps {
  children: React.ReactNode;
  className?: string;
}

export function Caption({ children, className }: CaptionProps) {
  return (
    <p className={cn('text-sm text-text-secondary leading-[1.4]', className)}>
      {children}
    </p>
  );
}