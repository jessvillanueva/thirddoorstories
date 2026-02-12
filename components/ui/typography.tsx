import { cn } from '@/lib/utils';

interface HeadingProps {
  children: React.ReactNode;
  level: 1 | 2 | 3;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  className?: string;
}

export function Heading({ children, level, as, className }: HeadingProps) {
  const Component = as || (`h${level}` as 'h1' | 'h2' | 'h3');
  
  const sizes = {
    1: 'text-3xl md:text-5xl leading-tight',
    2: 'text-2xl md:text-4xl leading-tight',
    3: 'text-xl md:text-2xl leading-snug',
  };

  const classes = cn(
    'font-bold text-charcoal',
    sizes[level],
    className
  );

  return <Component className={classes}>{children}</Component>;
}

interface BodyProps {
  children: React.ReactNode;
  className?: string;
}

export function Body({ children, className }: BodyProps) {
  const classes = cn(
    'text-base md:text-lg text-text-primary leading-relaxed',
    className
  );

  return <p className={classes}>{children}</p>;
}

interface CaptionProps {
  children: React.ReactNode;
  className?: string;
}

export function Caption({ children, className }: CaptionProps) {
  const classes = cn(
    'text-sm text-text-secondary leading-snug',
    className
  );

  return <p className={classes}>{children}</p>;
}
