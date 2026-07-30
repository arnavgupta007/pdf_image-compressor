import { Button, Eyebrow, Heading, Text } from "../components";
import { ImageImporter } from "../file-import/ImageImporter";
import { PdfImporter } from "../file-import/PdfImporter";
import type { AppRoute } from "../navigation/routes";

type FeaturePlaceholderProps = {
  route: AppRoute;
  onNavigateHome: () => void;
};

export function FeaturePlaceholder({
  onNavigateHome,
  route,
}: FeaturePlaceholderProps) {
  const importer =
    route.path === "/compress-pdf" ? <PdfImporter /> : <ImageImporter />;

  return (
    <section className="flex flex-1 flex-col py-4">
      <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>Feature</Eyebrow>
          <Heading>{route.title}</Heading>
          <Text className="mt-5 max-w-2xl">{route.description}</Text>
        </div>
        <Button onClick={onNavigateHome} size="lg" variant="secondary">
          Back to Home
        </Button>
      </div>

      {importer}
    </section>
  );
}
