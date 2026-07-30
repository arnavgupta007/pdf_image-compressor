import type { ReactNode } from "react";
import { Footer } from "../shell/Footer";

type AppLayoutProps = {
  children: ReactNode;
  nav?: ReactNode;
};

export function AppLayout({ children, nav }: AppLayoutProps) {
  return (
    <main className="min-h-screen bg-[rgb(var(--color-background))] text-foreground">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-8 py-6 lg:px-12">
        {nav}
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </div>
    </main>
  );
}
