// IndexedDB keeps player-supplied local card art separate from portable run JSON.
// External URL mappings are kept in a dedicated localStorage key so they can be
// batch-imported, edited, and exported back to card-images.json without rebuilding.

export interface ArtReference {
  url: string;
  permission: string;
  source?: string;
  license?: string;
}

export type RemoteArtMap = Record<string, Record<string, ArtReference>>;

const REMOTE_KEY = "spire-remote-art-v1";

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("spire-local-art", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("images");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function writeArt(id: string, file: File) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("images", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      tx.objectStore("images").put(file, id);
    });
  } finally {
    db.close();
  }
}

export async function deleteArt(id: string) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("images", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      tx.objectStore("images").delete(id);
    });
  } finally {
    db.close();
  }
}

export async function clearArt(prefix: string) {
  const db = await database();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("images", "readwrite");
      const store = tx.objectStore("images");
      const cursor = store.openCursor(
        IDBKeyRange.bound(prefix, prefix + "\uffff"),
      );
      cursor.onsuccess = () => {
        const entry = cursor.result;
        if (entry) {
          entry.delete();
          entry.continue();
        }
      };
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function loadArt(prefix: string) {
  const db = await database();
  try {
    return await new Promise<[string, File][]>((resolve, reject) => {
      const tx = db.transaction("images");
      const rows: [string, File][] = [];
      const cursor = tx
        .objectStore("images")
        .openCursor(IDBKeyRange.bound(prefix, prefix + "\uffff"));
      cursor.onsuccess = () => {
        const entry = cursor.result;
        if (entry) {
          rows.push([String(entry.key), entry.value]);
          entry.continue();
        }
      };
      tx.oncomplete = () => resolve(rows);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export function loadRemoteMap(): RemoteArtMap {
  try {
    const raw = JSON.parse(localStorage.getItem(REMOTE_KEY) || "{}");
    if (raw && typeof raw === "object" && !Array.isArray(raw)) return raw;
  } catch {
    // ignore corrupted local storage
  }
  return {};
}

export function saveRemoteMap(map: RemoteArtMap) {
  try {
    localStorage.setItem(REMOTE_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}
