import type { ReactNode } from "react";

type AppLayoutProps = {
  children: ReactNode;
  nav?: ReactNode;
};

export function AppLayout({ children, nav }: AppLayoutProps) {
  return (
    <main className="min-h-screen bg-[rgb(var(--color-background))] text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-10">
        {nav}
        <div className="flex flex-1 flex-col">{children}</div>
      </div>
    </main>
  );
}
