// Passwords for players (kids) and the parents' PIN.
// Only a salted PBKDF2-SHA-256 hash is kept (in the save and in the family's synced records),
// never the password itself. It works offline, so a child can log in without internet.
// Threat model: keep siblings out of each other's profile and kids out of the parents' area.
// Anyone in the family account can read the hashes, so this is not bank-grade protection.
// Draft: needs a security review before wider use.

export const PASSWORD_MIN = 4
const ITER = 150000

const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)))
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0))

async function derive(password, salt, iter) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password.normalize('NFC')), 'PBKDF2', false, ['deriveBits'])
  return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256)
}

// { v, salt, hash, iter, at } — safe to store and sync.
export async function makeCred(password) {
  if (typeof password !== 'string' || password.length < PASSWORD_MIN) throw new Error('short')
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(password, salt, ITER)
  return { v: 1, salt: b64(salt), hash: b64(hash), iter: ITER, at: new Date().toISOString() }
}

export async function checkCred(cred, password) {
  if (!cred?.hash || typeof password !== 'string') return false
  const got = new Uint8Array(await derive(password, unb64(cred.salt), cred.iter ?? ITER))
  const want = unb64(cred.hash)
  if (got.length !== want.length) return false
  let diff = 0
  for (let i = 0; i < got.length; i++) diff |= got[i] ^ want[i]
  return diff === 0
}
