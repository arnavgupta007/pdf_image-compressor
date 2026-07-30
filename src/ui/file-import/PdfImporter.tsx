import {
  type ChangeEvent,
  useCallback,
  useMemo,
  useRef,
  useState,
} from "react";

import { importPdfFiles } from "../../services/fileImport/PdfImporter";
import type {
  FileImportError,
  ImportedPdf,
} from "../../services/fileImport/types";
import { Button, FileIcon } from "../components";
import { formatFileSize } from "./formatters";
import { ImporterShell } from "./ImporterShell";
import { useFileDrop } from "./useFileDrop";

function PdfPreviewCard({
  onRemove,
  pdf,
}: {
  onRemove: (id: string) => void;
  pdf: ImportedPdf;
}) {
  return (
    <article className="rounded-[18px] border border-border bg-surface p-5 shadow-soft transition duration-150 hover:-translate-y-0.5 hover:shadow-lift">
      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted text-foreground-muted">
          <FileIcon className="h-8 w-8" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">
            {pdf.name}
          </h3>
          <dl className="mt-3 grid gap-2 text-sm text-foreground-muted sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em]">Size</dt>
              <dd className="mt-1 text-foreground">{formatFileSize(pdf.size)}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em]">Pages</dt>
              <dd className="mt-1 text-foreground">
                {pdf.pageCount ?? "Locked"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em]">Version</dt>
              <dd className="mt-1 text-foreground">
                {pdf.version ? `PDF ${pdf.version}` : "Unknown"}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em]">Protected</dt>
              <dd className="mt-1 text-foreground">
                {pdf.passwordProtected ? "Yes" : "No"}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <Button
        className="mt-5 w-full"
        onClick={() => onRemove(pdf.id)}
        variant="secondary"
      >
        Remove
      </Button>
    </article>
  );
}

export function PdfImporter() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [pdfs, setPdfs] = useState<ImportedPdf[]>([]);
  const [errors, setErrors] = useState<FileImportError[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);

  const totalSize = useMemo(
    () => pdfs.reduce((total, pdf) => total + pdf.size, 0),
    [pdfs],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      if (files.length === 0) {
        return;
      }

      setIsLoading(true);
      setPendingCount(files.length);

      const result = await importPdfFiles({
        existingPdfs: pdfs,
        files,
      });

      setPdfs((currentPdfs) => [...currentPdfs, ...result.pdfs]);
      setErrors(result.errors);
      setIsLoading(false);
      setPendingCount(0);
    },
    [pdfs],
  );

  const { dragHandlers, isDragging } = useFileDrop({ onFiles: addFiles });

  const handleBrowse = () => {
    inputRef.current?.click();
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    void addFiles(Array.from(event.target.files ?? []));
    event.target.value = "";
  };

  const removePdf = (id: string) => {
    setPdfs((currentPdfs) => currentPdfs.filter((pdf) => pdf.id !== id));
  };

  const clearPdfs = () => {
    setPdfs([]);
    setErrors([]);
  };

  return (
    <ImporterShell isDragging={isDragging} {...dragHandlers}>
      <input
        accept=".pdf,application/pdf"
        className="hidden"
        multiple
        onChange={handleInputChange}
        ref={inputRef}
        type="file"
      />

      <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Imported PDFs</h2>
          <p className="mt-1 text-sm text-foreground-muted">
            {pdfs.length} PDFs · {formatFileSize(totalSize)} original size
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={handleBrowse}>Browse PDFs</Button>
          <Button
            disabled={pdfs.length === 0}
            onClick={clearPdfs}
            variant="secondary"
          >
            Clear All
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="mt-5 rounded-2xl border border-border bg-surface-muted p-4">
          <div className="flex items-center justify-between text-sm text-foreground-muted">
            <span>Loading {pendingCount} files...</span>
            <span>Reading PDF metadata</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-border">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-accent" />
          </div>
        </div>
      ) : null}

      {errors.length > 0 ? (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-200">
          <p className="font-medium">Some files were skipped</p>
          <ul className="mt-2 space-y-1">
            {errors.map((error) => (
              <li key={error.id}>{error.message}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {pdfs.length === 0 && !isLoading ? (
        <div className="flex flex-1 items-center justify-center py-14">
          <div className="max-w-md text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[20px] border border-border bg-surface-muted text-foreground-muted">
              <FileIcon className="h-9 w-9" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-foreground">
              Drop PDFs anywhere here
            </h3>
            <p className="mt-3 text-sm leading-6 text-foreground-muted">
              Import PDF files only. Images and unsupported files are rejected
              on this page.
            </p>
            <Button className="mt-6" onClick={handleBrowse} size="lg">
              Browse PDFs
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {pdfs.map((pdf) => (
            <PdfPreviewCard key={pdf.id} onRemove={removePdf} pdf={pdf} />
          ))}
        </div>
      )}
    </ImporterShell>
  );
}

