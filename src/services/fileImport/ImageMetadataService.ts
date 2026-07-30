import type { ImageMetadata, SupportedImageFormat } from "./types";

function readAsArrayBuffer(file: File) {
  return new Promise<ArrayBuffer>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read image file."));
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.readAsArrayBuffer(file);
  });
}

function getBrowserImageMetadata(file: File, format: SupportedImageFormat) {
  return new Promise<ImageMetadata>((resolve, reject) => {
    const previewUrl = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      resolve({
        format,
        height: image.naturalHeight,
        previewUrl,
        width: image.naturalWidth,
      });
    };

    image.onerror = () => {
      URL.revokeObjectURL(previewUrl);
      reject(new Error(`${file.name} appears to be corrupted or unreadable.`));
    };

    image.src = previewUrl;
  });
}

function readTiffValue(
  view: DataView,
  offset: number,
  type: number,
  littleEndian: boolean,
) {
  if (type === 3) {
    return view.getUint16(offset, littleEndian);
  }

  if (type === 4) {
    return view.getUint32(offset, littleEndian);
  }

  return null;
}

async function getTiffMetadata(file: File): Promise<ImageMetadata> {
  const buffer = await readAsArrayBuffer(file);
  const view = new DataView(buffer);
  const byteOrder = view.getUint16(0, false);
  const littleEndian = byteOrder === 0x4949;

  if (!littleEndian && byteOrder !== 0x4d4d) {
    throw new Error(`${file.name} appears to be corrupted or unreadable.`);
  }

  if (view.getUint16(2, littleEndian) !== 42) {
    throw new Error(`${file.name} is not a readable TIFF image.`);
  }

  const ifdOffset = view.getUint32(4, littleEndian);
  const entryCount = view.getUint16(ifdOffset, littleEndian);
  let width: number | null = null;
  let height: number | null = null;

  for (let index = 0; index < entryCount; index += 1) {
    const entryOffset = ifdOffset + 2 + index * 12;
    const tag = view.getUint16(entryOffset, littleEndian);
    const type = view.getUint16(entryOffset + 2, littleEndian);
    const valueOffset = entryOffset + 8;

    if (tag === 256) {
      width = readTiffValue(view, valueOffset, type, littleEndian);
    }

    if (tag === 257) {
      height = readTiffValue(view, valueOffset, type, littleEndian);
    }
  }

  if (!width || !height) {
    throw new Error(`${file.name} is missing readable image dimensions.`);
  }

  return {
    format: "TIFF",
    height,
    width,
  };
}

export async function readImageMetadata(
  file: File,
  format: SupportedImageFormat,
) {
  if (format === "TIFF") {
    return getTiffMetadata(file);
  }

  return getBrowserImageMetadata(file, format);
}

