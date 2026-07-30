import { Button, Card, Eyebrow, Heading, Text } from "../components";
import { featureRoutes } from "../navigation/routes";

const homeActions = [
  {
    title: "Compress Images",
    description: "Reduce image file size for sharing and storage.",
    accent: "from-cyan-400 to-blue-500",
    path: "/compress-images",
  },
  {
    title: "Images to PDF",
    description: "Prepare selected images for a clean PDF export.",
    accent: "from-emerald-400 to-teal-500",
    path: "/images-to-pdf",
  },
  {
    title: "Resize Images",
    description: "Create image dimensions that fit your output needs.",
    accent: "from-amber-300 to-orange-500",
    path: "/resize-images",
  },
  {
    title: "Compress PDF",
    description: "Optimize PDF documents for lighter delivery.",
    accent: "from-rose-400 to-fuchsia-500",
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
    <section className="flex flex-1 flex-col justify-center py-8">
      <div className="max-w-3xl">
        <Eyebrow>PDF & Image Compressor</Eyebrow>
        <Heading>Fast desktop tools for everyday file cleanup.</Heading>
        <Text className="mt-5 max-w-2xl">
          Choose a task to start. Processing controls arrive in upcoming
          milestones.
        </Text>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {homeActions.map((action) => (
          <Card
            className="group flex min-h-64 flex-col justify-between overflow-hidden"
            key={action.title}
          >
            <div>
              <div
                className={[
                  "mb-8 h-2 w-24 rounded-full bg-gradient-to-r",
                  action.accent,
                ].join(" ")}
              />
              <h2 className="text-2xl font-semibold tracking-normal text-foreground">
                {action.title}
              </h2>
              <Text className="mt-3 max-w-sm">{action.description}</Text>
            </div>

            <Button
              className="mt-8 w-full"
              onClick={() => onNavigate(action.path)}
              size="lg"
            >
              Select
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
