import { useEffect, useRef, useState } from 'react'
import { PhotoFace } from './PhotoFace'
import { FIT_ERRORS, fitPhoto, loadLandmarker } from './faceFit'
import { hasPhoto, setPhoto } from './photoFlag'
import { deletePhoto, getPhoto, savePhoto } from './photoStore'
import { cleanAdjust } from './anchors'
import { PHOTO_FILTERS } from './realParts'
import { photoLook } from '../lib/avatarLook'
import './photo.css'

// "Usar minha foto": take a photo (front camera) or pick one, find the face, crop on it
// and show it with the chosen accessories. The photo is saved ONLY on this device.
// onDone(nextLook, record?) gets the look string with or without photo=1; when there is no
// profile yet (new player), or saveNow is false (a form that saves on "Salvar"), the record
// comes back too (null = remove), to be saved later with savePhoto / deletePhoto.
export default function PhotoStudio({ profileId, look, onDone, onClose, saveNow = true }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [mode, setMode] = useState('start') // start | camera | busy | preview
  const [record, setRecord] = useState(null)
  const [error, setError] = useState('')
  const [hasSaved, setHasSaved] = useState(false)

  useEffect(() => {
    if (profileId) getPhoto(profileId).then((r) => setHasSaved(!!r?.image))
    loadLandmarker().catch(() => {}) // warm up while the kid gets ready
    return () => stopCamera()
  }, [profileId])

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
  }

  async function openCamera() {
    setError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 960 } }, audio: false })
      streamRef.current = stream
      setMode('camera')
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play().catch(() => {})
        }
      })
    } catch {
      setError('Não deu para abrir a câmera. Você pode escolher uma foto do aparelho.')
      setMode('start')
    }
  }

  async function fit(source) {
    setMode('busy')
    setError('')
    try {
      const r = await fitPhoto(source)
      setRecord((prev) => ({ ...r, filter: prev?.filter ?? 'none', createdAt: new Date().toISOString() }))
      setMode('preview')
    } catch (e) {
      setError(FIT_ERRORS[e.message] ?? FIT_ERRORS.load)
      setMode('start')
    }
  }

  function snap() {
    const v = videoRef.current
    if (!v?.videoWidth) return
    const c = document.createElement('canvas')
    c.width = v.videoWidth
    c.height = v.videoHeight
    const g = c.getContext('2d')
    // like a mirror, the same as the preview the kid saw
    g.translate(c.width, 0)
    g.scale(-1, 1)
    g.drawImage(v, 0, 0)
    stopCamera()
    fit(c)
  }

  async function pickFile(e) {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    const url = URL.createObjectURL(f)
    const img = new Image()
    img.onload = () => {
      fit(img).finally(() => URL.revokeObjectURL(url))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      setError('Não consegui abrir essa imagem. Tente outra.')
    }
    img.src = url
  }

  // "Filtros e ajustes" on the photo already saved on this device
  async function editSaved() {
    const r = profileId ? await getPhoto(profileId) : null
    if (!r?.image) return
    setRecord(r)
    setMode('preview')
  }
  const hasHat = photoLook(look).hat !== 'none'
  const setFilter = (id) => setRecord((r) => ({ ...r, filter: id }))
  function nudge(dx, dy, ds) {
    setRecord((r) => {
      if (dx == null) return { ...r, adjust: null }
      const a = cleanAdjust(r.adjust)
      return { ...r, adjust: cleanAdjust({ x: a.x + dx, y: a.y + dy, s: a.s * ds }) }
    })
  }

  async function useIt() {
    if (!record) return
    if (profileId && saveNow) {
      await savePhoto(profileId, record)
      onDone(setPhoto(look, true))
    } else {
      onDone(setPhoto(look, true), record)
    }
  }

  async function removeIt() {
    if (profileId && saveNow) await deletePhoto(profileId)
    onDone(setPhoto(look, false), null)
  }

  function close() {
    stopCamera()
    onClose()
  }

  return (
    <div className="ps-backdrop" role="dialog" aria-modal="true" aria-label="Usar minha foto">
      <div className="ps-card">
        <h2 className="ps-title">📸 Minha foto</h2>
        <p className="ps-note">🔒 A foto fica só neste aparelho.</p>

        <div className="ps-stage">
          {mode === 'camera' && (
            <>
              <video ref={videoRef} className="ps-video" playsInline muted />
              <svg className="ps-guide" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <mask id="ps-hole">
                    <rect width="100" height="100" fill="#fff" />
                    <ellipse cx="50" cy="48" rx="25" ry="32" fill="#000" />
                  </mask>
                </defs>
                <rect width="100" height="100" fill="rgba(20,10,50,.45)" mask="url(#ps-hole)" />
                <ellipse cx="50" cy="48" rx="25" ry="32" fill="none" stroke="#fff" strokeWidth="1.2" strokeDasharray="3 2" />
              </svg>
            </>
          )}
          {mode === 'busy' && <div className="ps-busy">Procurando o seu rosto…</div>}
          {mode === 'preview' && <PhotoFace look={look} record={record} className="ps-preview" />}
          {mode === 'start' && <PhotoFace profileId={profileId} look={look} className="ps-preview" />}
        </div>

        {mode === 'camera' && <p className="ps-hint">Coloque o rosto dentro do oval e olhe para a câmera.</p>}
        {mode === 'preview' && record && (
          <div className="ps-tools">
            <p className="ps-label">✨ Filtro</p>
            <div className="ps-filters" role="radiogroup" aria-label="Filtro da foto">
              {PHOTO_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="radio"
                  aria-checked={(record.filter ?? 'none') === f.id}
                  className={`ps-filter ${(record.filter ?? 'none') === f.id ? 'on' : ''}`}
                  onClick={() => setFilter(f.id)}
                >
                  <span aria-hidden="true">{f.icon}</span>
                  {f.name}
                </button>
              ))}
            </div>
            {hasHat && (
              <>
                <p className="ps-label">🎩 Arrumar o chapéu</p>
                <div className="ps-nudge">
                  <button type="button" onClick={() => nudge(0, -3, 1)} aria-label="Subir o chapéu">⬆️</button>
                  <button type="button" onClick={() => nudge(0, 3, 1)} aria-label="Descer o chapéu">⬇️</button>
                  <button type="button" onClick={() => nudge(-3, 0, 1)} aria-label="Chapéu para a esquerda">⬅️</button>
                  <button type="button" onClick={() => nudge(3, 0, 1)} aria-label="Chapéu para a direita">➡️</button>
                  <button type="button" onClick={() => nudge(0, 0, 1 / 1.06)} aria-label="Diminuir o chapéu">➖</button>
                  <button type="button" onClick={() => nudge(0, 0, 1.06)} aria-label="Aumentar o chapéu">➕</button>
                  <button type="button" onClick={() => nudge()} aria-label="Voltar o chapéu ao lugar automático">↺</button>
                </div>
              </>
            )}
            <p className="ps-hint">Ficou legal? Os acessórios que você escolheu já estão no seu rosto!</p>
          </div>
        )}
        {error && (
          <p className="ps-error" role="alert">
            {error}
          </p>
        )}

        <div className="ps-actions">
          {mode === 'camera' && (
            <button type="button" className="btn ps-main" onClick={snap}>
              📸 Tirar foto
            </button>
          )}
          {mode === 'preview' && (
            <button type="button" className="btn ps-main" onClick={useIt}>
              ✅ Usar esta foto
            </button>
          )}
          {mode === 'start' && hasSaved && hasPhoto(look) && (
            <button type="button" className="btn ps-main" onClick={editSaved}>
              ✨ Filtros e ajustes
            </button>
          )}
          {(mode === 'start' || mode === 'preview') && (
            <>
              <button type="button" className="btn ps-alt" onClick={openCamera}>
                {mode === 'preview' ? '🔄 Tirar outra' : '📷 Abrir câmera'}
              </button>
              <label className="btn ps-alt ps-file">
                🖼️ Escolher foto
                <input type="file" accept="image/*" onChange={pickFile} />
              </label>
            </>
          )}
          {(hasSaved || hasPhoto(look)) && (mode === 'start' || mode === 'preview') && (
            <button type="button" className="btn ps-remove" onClick={removeIt}>
              🗑️ Remover foto
            </button>
          )}
          <button type="button" className="btn ps-close" onClick={close}>
            Voltar
          </button>
        </div>
      </div>
    </div>
  )
}
