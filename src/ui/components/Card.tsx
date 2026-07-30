import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <article
      className={[
        "rounded-3xl border border-border bg-surface p-6 shadow-soft",
        "transition-colors duration-200",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </article>
  );
}

