'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { compressImage, savePhoto } from '@/lib/photos';

// Optional step after the 4 taps, also used to write an entry from /journal.
// Skipping is one tap and never nags — any check-in is already saved.
export default function JournalStep({ onDone, skipLabel = 'Skip' }) {
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  const previewUrl = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);
  useEffect(() => () => previewUrl && URL.revokeObjectURL(previewUrl), [previewUrl]);

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      setPhoto(await compressImage(file));
    } catch {
      setError('Could not read that photo. Try another one.');
    }
  }

  async function handleSave() {
    if (!note.trim() && !photo) {
      onDone(null);
      return;
    }
    setSaving(true);
    let photoPath = null;
    if (photo) {
      try {
        photoPath = await savePhoto(photo);
      } catch {
        // Storage unavailable (e.g. private browsing). Keep the note.
        photoPath = null;
      }
    }
    onDone({ note: note.trim(), photoPath });
  }

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div>
        <h2 className="text-2xl font-semibold leading-tight text-zinc-900 dark:text-zinc-50">
          Anything worth remembering?
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Optional. A detail from a roll, something coach said, a whiteboard photo.
        </p>
      </div>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={4}
        maxLength={1000}
        placeholder="e.g. Got the underhook twice. Lost it when I flattened out."
        className="w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-base text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-50"
      />

      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />

      {previewUrl ? (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob URL */}
          <img src={previewUrl} alt="Journal photo" className="max-h-64 w-full rounded-xl object-cover" />
          <button
            type="button"
            onClick={() => setPhoto(null)}
            className="absolute right-2 top-2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white"
          >
            Remove
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="w-full rounded-xl border border-dashed border-zinc-300 px-5 py-4 text-sm font-medium text-zinc-600 transition active:scale-[0.98] hover:border-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-50"
        >
          + Add a photo
        </button>
      )}

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="mt-auto flex flex-col gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="w-full rounded-xl bg-zinc-900 px-5 py-4 text-base font-semibold text-white transition active:scale-[0.98] hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {saving ? 'Saving…' : note.trim() || photo ? 'Save' : skipLabel}
        </button>
      </div>
    </div>
  );
}
