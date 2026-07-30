import { ShieldIcon } from "../components/Icons";

export function Footer() {
  return (
    <footer className="mt-8 flex flex-col gap-3 border-t border-border pt-5 text-sm text-foreground-muted sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2">
          <ShieldIcon className="h-4 w-4" />
          <span>100% Offline</span>
        </span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-border" />
        <span>All processing happens locally</span>
      </div>
      <span>v0.1.0</span>
    </footer>
  );
}
