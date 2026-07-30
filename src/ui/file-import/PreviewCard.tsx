import { Button, FileIcon } from "../components";
import { formatFileSize } from "./formatters";
import type { ImportedImage } from "../../services/fileImport/types";

type PreviewCardProps = {
  image: ImportedImage;
  onRemove: (id: string) => void;
};

export function PreviewCard({ image, onRemove }: PreviewCardProps) {
  return (
    <article className="group rounded-[18px] border border-border bg-surface p-3 shadow-soft transition duration-150 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="aspect-[4/3] overflow-hidden rounded-[14px] border border-border bg-surface-muted">
        {image.previewUrl ? (
          <img
            alt=""
            className="h-full w-full object-cover"
            src={image.previewUrl}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-foreground-muted">
            <FileIcon className="h-10 w-10" />
          </div>
        )}
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <h3 className="truncate text-sm font-semibold text-foreground">
            {image.name}
          </h3>
          <p className="mt-1 text-xs text-foreground-muted">
            {image.format} · {image.width} x {image.height}
          </p>
          <p className="mt-1 text-xs text-foreground-muted">
            {formatFileSize(image.size)}
          </p>
        </div>

        <Button
          className="w-full"
          onClick={() => onRemove(image.id)}
          variant="secondary"
        >
          Remove
        </Button>
      </div>
    </article>
  );
}

