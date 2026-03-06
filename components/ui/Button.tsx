import Link, { LinkProps } from "next/link";
import { ComponentPropsWithoutRef, ReactNode } from "react";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg" | "full";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

type AsButton = BaseProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type AsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "href"> &
  LinkProps & { href: string };

export type ButtonProps = AsButton | AsLink;

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-canvas hover:bg-gold-dark focus-visible:ring-2 focus-visible:ring-gold/40",
  secondary:
    "bg-transparent border border-border-subtle text-text-primary hover:bg-surface hover:border-border-strong",
  ghost:
    "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface",
};

const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-[13px]",
  md: "px-5 py-2.5 text-[14px]",
  lg: "px-6 py-3 text-[16px]",
  full: "w-full px-5 py-2.5 text-[14px]",
};

function classes(variant: Variant = "primary", size: Size = "md", className?: string) {
  return clsx(
    "inline-flex items-center justify-center rounded-btn font-semibold transition-all duration-200",
    variants[variant],
    sizes[size],
    className
  );
}

export default function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const { href, children, variant, size, className, ...rest } = props;
    return (
      <Link
        href={href}
        className={classes(variant, size, clsx("no-underline", className))}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { children, variant, size, className, type = "button", ...rest } =
    props as AsButton;
  return (
    <button
      type={type}
      className={classes(variant, size, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
