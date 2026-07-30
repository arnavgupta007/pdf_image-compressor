import type { ReactNode } from "react";

type ImporterShellProps = {
  children: ReactNode;
  isDragging: boolean;
  onDragLeave: (event: React.DragEvent<HTMLElement>) => void;
  onDragOver: (event: React.DragEvent<HTMLElement>) => void;
  onDrop: (event: React.DragEvent<HTMLElement>) => void;
};

export function ImporterShell({
  children,
  isDragging,
  onDragLeave,
  onDragOver,
  onDrop,
}: ImporterShellProps) {
  return (
    <section
      className={[
        "flex flex-1 flex-col rounded-[24px] border border-border bg-surface p-5 shadow-soft transition duration-150",
        isDragging ? "scale-[1.005] border-accent shadow-lift" : "",
      ].join(" ")}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {children}
    </section>
  );
}

