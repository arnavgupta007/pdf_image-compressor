import type { HTMLAttributes, ReactNode } from "react";

type TypographyProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  className?: string;
};

export function Eyebrow({ children, className = "", ...props }: TypographyProps) {
  return (
    <p
      className={[
        "text-sm font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </p>
  );
}

export function Heading({ children, className = "", ...props }: TypographyProps) {
  return (
    <h1
      className={[
        "mt-4 max-w-3xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </h1>
  );
}

export function Text({ children, className = "", ...props }: TypographyProps) {
  return (
    <p
      className={[
        "text-base leading-7 text-foreground-muted",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </p>
  );
}

