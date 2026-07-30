import { type DragEvent, useState } from "react";

import { getFilesFromDataTransfer } from "./dropFolders";

type UseFileDropOptions = {
  onFiles: (files: File[]) => void | Promise<void>;
};

export function useFileDrop({ onFiles }: UseFileDropOptions) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDragging(false);
    }
  };

  const handleDrop = async (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDragging(false);
    await onFiles(await getFilesFromDataTransfer(event.dataTransfer));
  };

  return {
    dragHandlers: {
      onDragLeave: handleDragLeave,
      onDragOver: handleDragOver,
      onDrop: handleDrop,
    },
    isDragging,
  };
}

