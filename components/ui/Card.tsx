import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  highlight?: boolean;
}

export default function Card({
  children,
  className,
  hover = false,
  highlight = false,
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-card border border-border-subtle bg-surface",
        hover &&
          "transition-colors duration-200 hover:border-border-strong hover:bg-surface-hover",
        highlight && "bg-surface-active",
        className
      )}
    >
      {children}
    </div>
  );
}
