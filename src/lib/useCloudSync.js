// Keeps this device in sync with the family account (when a parent signed in on it).
// The game never waits for it: everything keeps working offline and catches up later.
import { useCallback, useEffect, useRef, useState } from 'react'
import { bootstrap, syncNow, applyRemote, pendingCount, forgetFamily, lastSync, listMembers, listInvites, cancelInvite, createInvite, joinFamily } from './sync'

// The login code is loaded only when needed, so the game opens fast (and offline).
const auth = () => import('./auth')

// An invite link (…/?convite=CODE) opened on this device: kept until a parent signs in here.
const INVITE_KEY = 'eq.invite'
try {
  const url = new URL(location.href)
  const code = url.searchParams.get('convite')
  if (code) {
    sessionStorage.setItem(INVITE_KEY, code)
    url.searchParams.delete('convite')
    history.replaceState(null, '', url)
  }
} catch {
  // no URL or storage (tests): ignore
}
const pendingInvite = () => {
  try {
    return sessionStorage.getItem(INVITE_KEY)
  } catch {
    return null
  }
}

export default function useCloudSync(state, setState) {
  const on = Boolean(state.settings.sync)
  const [status, setStatus] = useState(on ? 'waiting' : 'off') // off | waiting | syncing | ok | offline | error
  const stateRef = useRef(state)
  useEffect(() => {
    stateRef.current = state
  })

  const run = useCallback(async () => {
    if (!navigator.onLine) return setStatus('offline')
    setStatus('syncing')
    try {
      const { DATA_API_URL, token } = await auth()
      const events = await syncNow(DATA_API_URL, token)
      if (events.length) setState((s) => applyRemote(s, events))
      setStatus(pendingCount() ? 'waiting' : 'ok')
    } catch (e) {
      console.warn(e)
      setStatus('error')
    }
  }, [setState])

  // Coming back from Google: turn sync on and send what this device already has.
  useEffect(() => {
    let alive = true
    auth().then((a) => a.currentParent()).catch(() => null).then((parent) => {
      if (!alive || !parent) return
      if (!stateRef.current.settings.sync) {
        bootstrap(stateRef.current)
        setState((s) => ({ ...s, settings: { ...s.settings, sync: { email: parent.email } } }))
      }
    })
    return () => {
      alive = false
    }
  }, [setState])

  // Sync a few seconds after each change, when the internet comes back, when the app is reopened,
  // and every two minutes while it is open.
  useEffect(() => {
    if (!on) return
    const t = setTimeout(run, 3000)
    return () => clearTimeout(t)
  }, [on, state, run])
  useEffect(() => {
    if (!on) return
    const back = () => document.visibilityState === 'visible' && run()
    const offline = () => setStatus('offline')
    window.addEventListener('online', run)
    window.addEventListener('offline', offline)
    document.addEventListener('visibilitychange', back)
    const every = setInterval(run, 120000)
    return () => {
      window.removeEventListener('online', run)
      window.removeEventListener('offline', offline)
      document.removeEventListener('visibilitychange', back)
      clearInterval(every)
    }
  }, [on, run])

  const leave = async () => {
    await (await auth()).signOut()
    forgetFamily()
    setState((s) => ({ ...s, settings: { ...s.settings, sync: null } }))
    setStatus('off')
  }

  // Family with several parents (for example mother and father, each with a Google account).
  const members = async () => {
    const { DATA_API_URL, token } = await auth()
    return listMembers(DATA_API_URL, token)
  }
  const invites = async () => {
    const { DATA_API_URL, token } = await auth()
    return listInvites(DATA_API_URL, token)
  }
  const cancel = async (code) => {
    const { DATA_API_URL, token } = await auth()
    return cancelInvite(DATA_API_URL, token, code)
  }
  const invite = async (email) => {
    const { DATA_API_URL, token } = await auth()
    return createInvite(DATA_API_URL, token, email)
  }
  // After joining, this device's progress goes up again into the new family and the family's comes down.
  const join = async (code) => {
    const { DATA_API_URL, token } = await auth()
    await joinFamily(DATA_API_URL, token, code)
    bootstrap(stateRef.current)
    await run()
  }

  // Opened from an invite link: join that family as soon as a parent is signed in on this device.
  const [invited, setInvited] = useState(pendingInvite) // code | null
  const [inviteMsg, setInviteMsg] = useState(null) // 'joined' | 'invalid' | null
  useEffect(() => {
    if (!on || !invited) return
    let alive = true
    join(invited)
      .then(() => alive && setInviteMsg('joined'))
      .catch((e) => alive && e.message === 'invalid' && setInviteMsg('invalid'))
      .finally(() => {
        if (!alive) return
        try {
          sessionStorage.removeItem(INVITE_KEY)
        } catch {
          // ignore
        }
        setInvited(null)
      })
    return () => {
      alive = false
    }
  }, [on, invited]) // eslint-disable-line react-hooks/exhaustive-deps

  return { invited: Boolean(invited), inviteMsg, clearInviteMsg: () => setInviteMsg(null), members, invites, cancelInvite: cancel, createInvite: invite, joinFamily: join, on, email: state.settings.sync?.email ?? null, familyInfo: state.settings.familyInfo ?? null, status, pending: pendingCount(), lastSync: lastSync(), signIn: async () => (await auth()).signInWithGoogle(), signOut: leave, syncNow: run }
}
