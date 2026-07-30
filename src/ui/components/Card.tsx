import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <article
      className={[
        "rounded-[20px] border border-border bg-surface p-6 shadow-soft",
        "transition-colors duration-150",
        className,
      ].join(" ")}
      {...props}
    >
      {children}
    </article>
  );
}
