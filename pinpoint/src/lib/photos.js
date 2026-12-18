// Journal photos.
//
// Photos are too big for localStorage, so they live in IndexedDB on the
// device. When signed in, they're also uploaded to the private Supabase
// Storage bucket `journal-photos` at `<user_id>/<photo_id>.jpg`, so a
// second device can fetch them with a short-lived signed URL.

import { getSupabase } from './supabase';

const DB_NAME = 'pinpoint';
const STORE = 'photos';
const BUCKET = 'journal-photos';
const MAX_EDGE = 1280;
const JPEG_QUALITY = 0.75;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idb(mode, fn) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

// Downscale a camera photo (often 4000px+, several MB) to a ~150KB JPEG.
export async function compressImage(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('compress failed'))),
      'image/jpeg',
      JPEG_QUALITY,
    );
  });
}

/**
 * Save a photo locally and (if signed in) upload it.
 * Returns the photo path to store on the journal entry.
 */
export async function savePhoto(blob) {
  const id = crypto.randomUUID();
  await idb('readwrite', (s) => s.put(blob, id));

  const sb = getSupabase();
  if (!sb) return id;
  const { data } = await sb.auth.getSession();
  const userId = data.session?.user?.id;
  if (!userId) return id;

  const path = `${userId}/${id}.jpg`;
  await idb('readwrite', (s) => s.put(blob, path));
  const { error } = await sb.storage.from(BUCKET).upload(path, blob, {
    contentType: 'image/jpeg',
    upsert: false,
  });
  if (error) console.error('[supabase] photo upload failed', error);
  return path;
}

/** Returns a displayable URL for a stored photo path, or null. */
export async function getPhotoUrl(path) {
  if (!path) return null;
  try {
    const local = await idb('readonly', (s) => s.get(path));
    if (local) return URL.createObjectURL(local);
  } catch {
    // IndexedDB unavailable (private mode) — fall through to remote.
  }
  const sb = getSupabase();
  if (!sb || !path.includes('/')) return null;
  const { data, error } = await sb.storage.from(BUCKET).createSignedUrl(path, 60 * 60);
  if (error) return null;
  return data.signedUrl;
}

export async function clearLocalPhotos() {
  try {
    await idb('readwrite', (s) => s.clear());
  } catch {
    // nothing to clear
  }
}
