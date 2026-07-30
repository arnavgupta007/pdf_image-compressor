type LegacyFileSystemEntry = {
  isDirectory: boolean;
  isFile: boolean;
  name: string;
};

type LegacyFileSystemFileEntry = LegacyFileSystemEntry & {
  file: (success: (file: File) => void, error: (error: DOMException) => void) => void;
};

type LegacyFileSystemDirectoryReader = {
  readEntries: (
    success: (entries: LegacyFileSystemEntry[]) => void,
    error: (error: DOMException) => void,
  ) => void;
};

type LegacyFileSystemDirectoryEntry = LegacyFileSystemEntry & {
  createReader: () => LegacyFileSystemDirectoryReader;
};

type EntryDataTransferItem = DataTransferItem & {
  webkitGetAsEntry?: () => LegacyFileSystemEntry | null;
};

function readFileEntry(entry: LegacyFileSystemFileEntry) {
  return new Promise<File>((resolve, reject) => {
    entry.file(resolve, reject);
  });
}

function readDirectoryEntries(reader: LegacyFileSystemDirectoryReader) {
  return new Promise<LegacyFileSystemEntry[]>((resolve, reject) => {
    reader.readEntries(resolve, reject);
  });
}

async function collectDirectoryFiles(entry: LegacyFileSystemDirectoryEntry) {
  const reader = entry.createReader();
  const files: File[] = [];
  let entries = await readDirectoryEntries(reader);

  while (entries.length > 0) {
    for (const childEntry of entries) {
      files.push(...(await collectEntryFiles(childEntry)));
    }

    entries = await readDirectoryEntries(reader);
  }

  return files;
}

async function collectEntryFiles(entry: LegacyFileSystemEntry): Promise<File[]> {
  if (entry.isFile) {
    return [await readFileEntry(entry as LegacyFileSystemFileEntry)];
  }

  if (entry.isDirectory) {
    return collectDirectoryFiles(entry as LegacyFileSystemDirectoryEntry);
  }

  return [];
}

export async function getFilesFromDataTransfer(dataTransfer: DataTransfer) {
  const itemEntries: LegacyFileSystemEntry[] = [];

  Array.from(dataTransfer.items).forEach((item) => {
    const entry = (item as EntryDataTransferItem).webkitGetAsEntry?.();

    if (entry) {
      itemEntries.push(entry);
    }
  });

  if (itemEntries.length === 0) {
    return Array.from(dataTransfer.files);
  }

  const files = await Promise.all(itemEntries.map(collectEntryFiles));

  return files.flat();
}
