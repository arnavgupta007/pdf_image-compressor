import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconBase({ children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width="24"
      {...props}
    >
      {children}
    </svg>
  );
}

export function AppLogoIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3.75h7l4 4v12.5H7z" />
      <path d="M14 3.75v4h4" />
      <path d="M9.75 13.25h4.5" />
      <path d="M9.75 16.25h3" />
    </IconBase>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect height="14" rx="2" width="16" x="4" y="5" />
      <path d="m4 15 4-4 4 4 2-2 6 6" />
      <circle cx="15.5" cy="9.5" r="1.25" />
    </IconBase>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3.75h7l4 4v12.5H7z" />
      <path d="M14 3.75v4h4" />
    </IconBase>
  );
}

export function ResizeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M8 4H4v4" />
      <path d="M16 4h4v4" />
      <path d="M8 20H4v-4" />
      <path d="M16 20h4v-4" />
      <path d="M4 4l5 5" />
      <path d="M20 4l-5 5" />
      <path d="M4 20l5-5" />
      <path d="M20 20l-5-5" />
    </IconBase>
  );
}

export function CompressIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3.75h7l4 4v12.5H7z" />
      <path d="M14 3.75v4h4" />
      <path d="M10 12h4" />
      <path d="M12 10v4" />
      <path d="m9 17 2-2" />
      <path d="m15 17-2-2" />
    </IconBase>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 5l7 7-7 7" />
    </IconBase>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.75v2" />
      <path d="M12 19.25v2" />
      <path d="m4.75 4.75 1.4 1.4" />
      <path d="m17.85 17.85 1.4 1.4" />
      <path d="M2.75 12h2" />
      <path d="M19.25 12h2" />
      <path d="m4.75 19.25 1.4-1.4" />
      <path d="m17.85 6.15 1.4-1.4" />
    </IconBase>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.75v2" />
      <path d="M12 19.25v2" />
      <path d="M2.75 12h2" />
      <path d="M19.25 12h2" />
      <path d="m4.75 4.75 1.4 1.4" />
      <path d="m17.85 17.85 1.4 1.4" />
      <path d="m4.75 19.25 1.4-1.4" />
      <path d="m17.85 6.15 1.4-1.4" />
    </IconBase>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 14.7A7.5 7.5 0 0 1 9.3 4a8 8 0 1 0 10.7 10.7Z" />
    </IconBase>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s7-3.5 7-9.5V5.75L12 3 5 5.75v5.75C5 17.5 12 21 12 21Z" />
      <path d="m9.5 12 1.75 1.75L15 10" />
    </IconBase>
  );
}

