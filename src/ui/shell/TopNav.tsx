import {
  AppLogoIcon,
  Button,
  MoonIcon,
  SettingsIcon,
  SunIcon,
} from "../components";

type TopNavProps = {
  isDarkMode: boolean;
  onNavigate: (path: string) => void;
  onToggleTheme: () => void;
};

export function TopNav({
  isDarkMode,
  onNavigate,
  onToggleTheme,
}: TopNavProps) {
  return (
    <header className="mb-10 flex h-16 items-center justify-between rounded-[20px] border border-border bg-surface px-4 shadow-soft">
      <div className="flex items-center gap-3">
        <button
          aria-label="Go to home"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-muted text-foreground transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          onClick={() => onNavigate("/")}
          type="button"
        >
          <AppLogoIcon className="h-5 w-5" />
        </button>
        <div>
          <p className="text-base font-semibold text-foreground">
            PDF & Image Compressor
          </p>
        </div>
      </div>

      <nav className="flex items-center gap-2" aria-label="App controls">
        <Button
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          onClick={onToggleTheme}
          variant="secondary"
        >
          {isDarkMode ? (
            <SunIcon className="h-4 w-4" />
          ) : (
            <MoonIcon className="h-4 w-4" />
          )}
          {isDarkMode ? "Light" : "Dark"}
        </Button>
        <Button aria-label="Settings placeholder" variant="secondary">
          <SettingsIcon className="h-4 w-4" />
          Settings
        </Button>
      </nav>
    </header>
  );
}
