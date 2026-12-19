// A built avatar ('av1:...') can carry "photo=1": on a device that has this player's photo,
// the photo is shown with the chosen accessories; anywhere else, the drawn avatar.
// The photo itself never goes into the avatar string (that string syncs to the cloud).
export const PHOTO_LOOK = 'av1:photo=1' // default drawn look + photo
export const hasPhoto = (v) => typeof v === 'string' && v.startsWith('av1:') && v.slice(4).split('.').includes('photo=1')
export function setPhoto(v, on) {
  const base = typeof v === 'string' && v.startsWith('av1:') ? v : 'av1:'
  const pairs = base.slice(4).split('.').filter((p) => p && p !== 'photo=1')
  if (on) pairs.push('photo=1')
  return 'av1:' + pairs.join('.')
}
