import {
  ArrowRightIcon,
  CompressIcon,
  Eyebrow,
  FileIcon,
  Heading,
  ImageIcon,
  ResizeIcon,
  Text,
} from "../components";
import { featureRoutes } from "../navigation/routes";

const homeActions = [
  {
    title: "Compress Images",
    description: "Reduce image file size for sharing and storage.",
    Icon: ImageIcon,
    path: "/compress-images",
  },
  {
    title: "Images to PDF",
    description: "Prepare selected images for a clean PDF export.",
    Icon: FileIcon,
    path: "/images-to-pdf",
  },
  {
    title: "Resize Images",
    description: "Create image dimensions that fit your output needs.",
    Icon: ResizeIcon,
    path: "/resize-images",
  },
  {
    title: "Compress PDF",
    description: "Optimize PDF documents for lighter delivery.",
    Icon: CompressIcon,
    path: "/compress-pdf",
  },
].map((action) => ({
  ...action,
  description:
    featureRoutes.find((route) => route.path === action.path)?.description ??
    action.description,
}));

type HomeProps = {
  onNavigate: (path: string) => void;
};

export function Home({ onNavigate }: HomeProps) {
  return (
    <section className="flex flex-1 flex-col justify-center py-4">
      <div className="max-w-3xl">
        <Eyebrow>PDF & Image Compressor</Eyebrow>
        <Heading>Fast desktop tools for everyday file cleanup.</Heading>
        <Text className="mt-5 max-w-2xl">
          Choose a task to start. Processing controls arrive in upcoming
          milestones.
        </Text>
      </div>

      <div className="mt-12 grid gap-6 xl:grid-cols-2">
        {homeActions.map((action) => (
          <button
            aria-label={action.title}
            className="group flex min-h-44 items-center gap-8 rounded-[20px] border border-border bg-surface p-8 text-left shadow-soft transition duration-150 hover:-translate-y-0.5 hover:scale-[1.005] hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            key={action.title}
            onClick={() => onNavigate(action.path)}
            type="button"
          >
            <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-[18px] border border-border bg-surface-muted text-foreground">
              <action.Icon className="h-10 w-10" />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xl font-semibold text-foreground">
                {action.title}
              </span>
              <span className="mt-3 block max-w-sm text-base leading-7 text-foreground-muted">
                {action.description}
              </span>
            </span>

            <ArrowRightIcon className="h-7 w-7 shrink-0 text-foreground transition-transform duration-150 group-hover:translate-x-1" />
          </button>
        ))}
      </div>
    </section>
  );
}
