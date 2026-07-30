import { Button } from "../components";
import { featureRoutes } from "../navigation/routes";

type TopNavProps = {
  activePath: string;
  isDarkMode: boolean;
  onNavigate: (path: string) => void;
  onToggleTheme: () => void;
};

export function TopNav({
  activePath,
  isDarkMode,
  onNavigate,
  onToggleTheme,
}: TopNavProps) {
  return (
    <header className="mb-8 flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-3">
        <button
          aria-label="Go to home"
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500 text-base font-bold text-slate-950 transition-colors hover:bg-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          onClick={() => onNavigate("/")}
          type="button"
        >
          PI
        </button>
        <div>
          <p className="text-base font-semibold text-foreground">
            PDF & Image Compressor
          </p>
          <p className="text-sm text-foreground-muted">Desktop toolkit</p>
        </div>
      </div>

      <nav className="flex flex-wrap items-center gap-2" aria-label="Primary">
        {featureRoutes.map((route) => (
          <Button
            className={
              activePath === route.path
                ? "bg-surface-muted text-foreground"
                : undefined
            }
            key={route.path}
            onClick={() => onNavigate(route.path)}
            variant="ghost"
          >
            {route.title}
          </Button>
        ))}
        <Button onClick={onToggleTheme} variant="secondary">
          {isDarkMode ? "Light" : "Dark"}
        </Button>
        <Button aria-label="Settings placeholder" variant="secondary">
          Settings
        </Button>
      </nav>
    </header>
  );
}

