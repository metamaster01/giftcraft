"use client";

import { del, get, set } from "idb-keyval";

/**
 * Photos are shrunk in the browser (so uploads are small and R2 storage stays
 * cheap) and kept in IndexedDB until checkout, when they go to R2.
 */

const PREFIX = "gc:photo:";
const MAX_SIDE = 1280;

export class PhotoError extends Error {}

async function shrink(file: File): Promise<Blob> {
  if (!file.type.startsWith("image/")) throw new PhotoError("That file isn't a photo.");
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new PhotoError("We couldn't read that photo. Try a JPG or PNG.");
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new PhotoError("Your browser couldn't process that photo.");
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", 0.82));
  if (!blob) throw new PhotoError("Your browser couldn't process that photo.");
  return blob;
}

export async function addPhoto(file: File): Promise<string> {
  const blob = await shrink(file);
  const id = crypto.randomUUID();
  await set(PREFIX + id, blob);
  return id;
}

export async function removePhoto(id: string) {
  await del(PREFIX + id);
}

export async function getPhotoBlob(id: string): Promise<Blob | undefined> {
  return get<Blob>(PREFIX + id);
}

/** Make an object URL for every id. Call `revoke` on the result when done. */
export async function loadPhotoUrls(ids: string[]) {
  const urls: Record<string, string> = {};
  await Promise.all(
    ids.map(async (id) => {
      const blob = await getPhotoBlob(id);
      if (blob) urls[id] = URL.createObjectURL(blob);
    }),
  );
  return {
    urls,
    revoke: () => Object.values(urls).forEach((u) => URL.revokeObjectURL(u)),
  };
}
