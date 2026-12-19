// Family account: a parent signs in with Google (Neon Auth) once per device.
// The children never need an e-mail. The login only decides which family the progress belongs to.
// These two addresses are public (not secrets): they can be changed in .env with
// VITE_NEON_AUTH_URL and VITE_NEON_DATA_API_URL.
import { createInternalNeonAuth } from '@neondatabase/auth'
import { BetterAuthVanillaAdapter } from '@neondatabase/auth/vanilla'

export const AUTH_URL = import.meta.env.VITE_NEON_AUTH_URL || 'https://ep-steep-fog-bl5jhabx.neonauth.c-17.us-east-1.aws.neon.tech/neondb/auth'
export const DATA_API_URL = import.meta.env.VITE_NEON_DATA_API_URL || 'https://ep-steep-fog-bl5jhabx.apirest.c-17.us-east-1.aws.neon.tech/neondb/rest/v1'

let neon = null
const client = () => (neon ??= createInternalNeonAuth(AUTH_URL, { adapter: BetterAuthVanillaAdapter() }))

// The signed-in parent ({ email, name }) or null. Offline it answers null without throwing.
export async function currentParent() {
  if (!navigator.onLine) return null
  try {
    const { data } = await client().adapter.getSession()
    return data?.user ? { email: data.user.email, name: data.user.name } : null
  } catch {
    return null
  }
}

// Opens Google; the browser comes back to this page signed in.
export function signInWithGoogle() {
  return client().adapter.signIn.social({ provider: 'google', callbackURL: window.location.href.split('#')[0] })
}

export async function signOut() {
  try {
    await client().adapter.signOut()
  } catch {
    // offline: the session simply expires later
  }
}

// Short-lived token for the Data API, or null when nobody is signed in.
export async function token() {
  try {
    return await client().getJWTToken()
  } catch {
    return null
  }
}
