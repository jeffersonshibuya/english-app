// Players' face photos, kept ONLY on this device (IndexedDB, or localStorage as a fallback).
// Nothing here is part of the saved game state, so it is never synced or sent anywhere.
// Record: { image: JPEG data URL (square face crop, ~320 px), landmarks: { leftEye, rightEye, noseTip, chin, forehead, faceWidth } in 0..1 of the crop, or null,
//   adjust: { x, y, s } hat nudge or null, filter: color filter id, createdAt }
const DB = 'englishQuest.photos'
const STORE = 'photos'
const LS = (id) => `englishQuest.photo.${id}`

const cache = new Map() // id -> record | null
const listeners = new Set()
const emit = (id) => listeners.forEach((fn) => fn(id))
export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

let dbp = null
function db() {
  if (!globalThis.indexedDB) return Promise.reject(new Error('no idb'))
  dbp ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbp
}
async function idb(mode, fn) {
  const d = await db()
  return new Promise((resolve, reject) => {
    const tx = d.transaction(STORE, mode)
    const req = fn(tx.objectStore(STORE))
    tx.oncomplete = () => resolve(req?.result)
    tx.onerror = () => reject(tx.error)
  })
}

export const cachedPhoto = (id) => cache.get(id)

export async function getPhoto(id) {
  if (!id) return null
  if (cache.has(id)) return cache.get(id)
  let rec = null
  try {
    rec = (await idb('readonly', (s) => s.get(id))) ?? null
  } catch {
    try {
      rec = JSON.parse(localStorage.getItem(LS(id)) ?? 'null')
    } catch {
      rec = null
    }
  }
  cache.set(id, rec)
  return rec
}

export async function savePhoto(id, rec) {
  const value = {
    image: rec.image,
    landmarks: rec.landmarks ?? null,
    adjust: rec.adjust ?? null, // hat nudge { x, y, s } (see anchors.js)
    filter: rec.filter ?? 'none', // photo color filter id (see realParts.js PHOTO_FILTERS)
    createdAt: rec.createdAt ?? new Date().toISOString(),
  }
  try {
    await idb('readwrite', (s) => s.put(value, id))
  } catch {
    localStorage.setItem(LS(id), JSON.stringify(value))
  }
  cache.set(id, value)
  emit(id)
  return value
}

export async function deletePhoto(id) {
  try {
    await idb('readwrite', (s) => s.delete(id))
  } catch {
    // no IndexedDB: only the fallback below
  }
  try {
    localStorage.removeItem(LS(id))
  } catch {
    // ignore
  }
  cache.set(id, null)
  emit(id)
}
