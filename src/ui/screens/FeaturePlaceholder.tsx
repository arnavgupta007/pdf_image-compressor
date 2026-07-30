import { Button, Card, Eyebrow, Heading, Text } from "../components";
import type { AppRoute } from "../navigation/routes";

type FeaturePlaceholderProps = {
  route: AppRoute;
  onNavigateHome: () => void;
};

export function FeaturePlaceholder({
  onNavigateHome,
  route,
}: FeaturePlaceholderProps) {
  return (
    <section className="flex flex-1 items-center py-8">
      <Card className="w-full max-w-3xl p-8 sm:p-10">
        <Eyebrow>Feature</Eyebrow>
        <Heading>{route.title}</Heading>
        <Text className="mt-5 max-w-2xl">{route.description}</Text>
        <Button className="mt-8" onClick={onNavigateHome} size="lg">
          Back to Home
        </Button>
      </Card>
    </section>
  );
}

