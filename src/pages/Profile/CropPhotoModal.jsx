import { useRef, useState } from 'react'
import Button from '../../components/Button.jsx'
import imageSmIcon from '../../assets/icon-image-sm.svg'
import imageLgIcon from '../../assets/icon-image-lg.svg'
import warningLgIcon from '../../assets/icon-warning-lg.svg'

const RING_RATIO = 280 / 376 // crop circle size relative to the preview box (from the design)
const OUTPUT = 320 // saved image size (px)

/*
  "Crop your photo" popup: drag the photo to move it, use the slider to zoom.
  Shows "Upload failed" instead when the image can't be read.
*/
export default function CropPhotoModal({ src, failed, onCancel, onRetry, onFailed, onSave }) {
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [base, setBase] = useState(null) // photo size at zoom 1 (covers the preview box)
  const previewRef = useRef(null)
  const imgRef = useRef(null)
  const drag = useRef(null)

  // Scale the photo so it just covers the square preview (like background-size: cover).
  function onImageLoad() {
    const img = imgRef.current
    const box = previewRef.current.clientWidth
    const scale = Math.max(box / img.naturalWidth, box / img.naturalHeight)
    setBase({ width: img.naturalWidth * scale, height: img.naturalHeight * scale, scale })
  }

  // Keep the photo covering the whole preview while dragging / zooming (no empty gaps).
  function clamp(next, z = zoom) {
    if (!base) return next
    const box = previewRef.current.clientWidth
    const maxX = Math.max(0, (base.width * z - box) / 2)
    const maxY = Math.max(0, (base.height * z - box) / 2)
    return {
      x: Math.min(maxX, Math.max(-maxX, next.x)),
      y: Math.min(maxY, Math.max(-maxY, next.y)),
    }
  }

  function onPointerDown(e) {
    drag.current = { startX: e.clientX, startY: e.clientY, from: offset }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e) {
    if (!drag.current) return
    const { startX, startY, from } = drag.current
    setOffset(clamp({ x: from.x + e.clientX - startX, y: from.y + e.clientY - startY }))
  }

  function onZoom(value) {
    setZoom(value)
    setOffset((o) => clamp(o, value))
  }

  // Cut the area inside the circle out of the original image.
  function save() {
    const img = imgRef.current
    const scale = base.scale * zoom
    const size = (previewRef.current.clientWidth * RING_RATIO) / scale
    const centerX = img.naturalWidth / 2 - offset.x / scale
    const centerY = img.naturalHeight / 2 - offset.y / scale
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = OUTPUT
    canvas
      .getContext('2d')
      .drawImage(img, centerX - size / 2, centerY - size / 2, size, size, 0, 0, OUTPUT, OUTPUT)
    onSave(canvas.toDataURL('image/jpeg', 0.9))
  }

  return (
    <div className="crop-scrim">
      <div className="crop-card" role="dialog" aria-modal="true" aria-labelledby="crop-title">
        <h2 id="crop-title" className="crop-card__title">
          {failed ? 'Upload failed' : 'Crop your photo'}
        </h2>
        <p className="crop-card__subtitle">
          {failed
            ? 'Check your connection and try again.'
            : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
        </p>

        {failed ? (
          <div className="crop-card__preview crop-card__preview--failed">
            <span className="crop-card__failed-icon">
              <img src={warningLgIcon} alt="" width="28" height="28" />
            </span>
            <p>Upload failed</p>
          </div>
        ) : (
          <>
            <div
              ref={previewRef}
              className="crop-card__preview crop-card__preview--draggable"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={() => (drag.current = null)}
            >
              <img
                ref={imgRef}
                src={src}
                alt="Photo to crop"
                draggable="false"
                style={{
                  width: base?.width,
                  height: base?.height,
                  transform: `translate(-50%, -50%) translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                }}
                onLoad={onImageLoad}
                onError={onFailed}
              />
              <div className="crop-card__ring" />
            </div>

            <div className="crop-card__zoom">
              <img src={imageSmIcon} alt="" width="16" height="16" />
              <input
                type="range"
                min="1"
                max="3"
                step="0.01"
                value={zoom}
                aria-label="Zoom"
                onChange={(e) => onZoom(Number(e.target.value))}
              />
              <img src={imageLgIcon} alt="" width="20" height="20" />
            </div>
          </>
        )}

        <div className="crop-card__actions">
          <button type="button" className="crop-card__cancel" onClick={onCancel}>
            Cancel
          </button>
          {failed ? (
            <Button className="crop-card__save" onClick={onRetry}>
              Try Again
            </Button>
          ) : (
            <Button className="crop-card__save" onClick={save}>
              Save Photo
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
