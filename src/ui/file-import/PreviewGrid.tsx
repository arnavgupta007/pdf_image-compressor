import type { ImportedImage } from "../../services/fileImport/types";
import { PreviewCard } from "./PreviewCard";

type PreviewGridProps = {
  images: ImportedImage[];
  onRemove: (id: string) => void;
};

export function PreviewGrid({ images, onRemove }: PreviewGridProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {images.map((image) => (
        <PreviewCard image={image} key={image.id} onRemove={onRemove} />
      ))}
    </div>
  );
}

