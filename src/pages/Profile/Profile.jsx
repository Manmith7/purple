import { useRef, useState } from 'react'
import Button from '../../components/Button.jsx'
import TextField from '../../components/TextField.jsx'
import ErrorMessage from '../../components/ErrorMessage.jsx'
import CropPhotoModal from './CropPhotoModal.jsx'
import userIcon from '../../assets/icon-user.svg'
import warningIcon from '../../assets/icon-warning-error.svg'
import { isUsernameTaken, suggestUsernames } from '../../data/mockAuth.js'
import './Profile.css'

const MAX_SIZE_MB = 5
const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']

const PHOTO_ERRORS = {
  required: 'A profile photo is required',
  invalid: 'Please upload a PNG or JPG image',
  large: `This file is too large. Please use a PNG or JPG under ${MAX_SIZE_MB}MB.`,
}

// 3f — "Complete your profile" (photo, name and username).
export default function Profile({ onDone }) {
  const fileInput = useRef(null)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [username, setUsername] = useState('')
  const [photo, setPhoto] = useState(null) // cropped image (data URL)
  const [photoError, setPhotoError] = useState('') // key of PHOTO_ERRORS
  const [usernameTaken, setUsernameTaken] = useState(false)
  const [cropSrc, setCropSrc] = useState(null) // image being cropped
  const [uploadFailed, setUploadFailed] = useState(false)

  const fieldsFilled = first.trim() && last.trim() && username.trim()
  const complete = fieldsFilled && photo && !usernameTaken

  function pickFile() {
    fileInput.current.value = ''
    fileInput.current.click()
  }

  function handleFile(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!ALLOWED_TYPES.includes(file.type)) return setPhotoError('invalid')
    if (file.size > MAX_SIZE_MB * 1024 * 1024) return setPhotoError('large')

    const reader = new FileReader()
    reader.onload = () => {
      setPhotoError('')
      setUploadFailed(false)
      setCropSrc(reader.result)
    }
    reader.onerror = () => setUploadFailed(true)
    reader.readAsDataURL(file)
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!photo) return setPhotoError('required')
    if (isUsernameTaken(username)) return setUsernameTaken(true)
    onDone()
  }

  // Button colour follows the design: grey (empty) → black (filled) → purple (all done).
  let buttonVariant = 'primary'
  if (complete) buttonVariant = 'brand'
  else if (photoError) buttonVariant = 'muted'

  return (
    <>
      <form className="profile-card" onSubmit={handleSubmit} noValidate>
        <h2 className="profile-card__title">Complete your profile</h2>
        <p className="profile-card__subtitle">This is how fans will see you.</p>

        <input ref={fileInput} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={handleFile} />

        {photo ? (
          <div className="avatar-upload avatar-upload--filled">
            <button type="button" className="avatar-upload__photo" onClick={pickFile} aria-label="Replace photo">
              <img src={photo} alt="Your profile" />
            </button>
            <button type="button" className="avatar-upload__replace" onClick={pickFile}>
              Replace Photo
            </button>
          </div>
        ) : (
          <button
            type="button"
            className={`avatar-upload ${photoError ? 'avatar-upload--error' : ''}`}
            onClick={pickFile}
            aria-label="Upload profile photo"
          >
            <span className="avatar-upload__circle">
              <img src={userIcon} alt="" width="45" height="45" />
            </span>
            <span className="avatar-upload__plus">+</span>
          </button>
        )}

        {photoError && (
          <p className="profile-card__photo-error" role="alert">
            <img src={warningIcon} alt="" width="16" height="16" />
            {PHOTO_ERRORS[photoError]}
          </p>
        )}

        <div className="profile-card__row">
          <label className="profile-field">
            <span className="profile-field__label">First Name</span>
            <TextField placeholder="First name" value={first} onChange={(e) => setFirst(e.target.value)} />
          </label>
          <label className="profile-field">
            <span className="profile-field__label">Last Name</span>
            <TextField placeholder="Last name" value={last} onChange={(e) => setLast(e.target.value)} />
          </label>
        </div>

        <div className="profile-field">
          <label className="profile-field__label" htmlFor="username">
            Username
          </label>
          <TextField
            id="username"
            placeholder="Choose a username"
            value={username}
            error={usernameTaken}
            onChange={(e) => {
              setUsername(e.target.value.replace(/\s/g, '').toLowerCase())
              setUsernameTaken(false)
            }}
          />
          {usernameTaken && (
            <>
              <ErrorMessage>This username is already taken.</ErrorMessage>
              <div className="suggestions">
                <span className="suggestions__label">Try:</span>
                {suggestUsernames(first, last).map((s) => (
                  <button
                    type="button"
                    key={s}
                    className="suggestions__chip"
                    onClick={() => {
                      setUsername(s)
                      setUsernameTaken(false)
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        <p className="profile-card__url">creators.app/{username || 'username'}</p>

        <Button type="submit" variant={buttonVariant} className="profile-card__button" disabled={!fieldsFilled}>
          Continue
        </Button>
      </form>

      {(cropSrc || uploadFailed) && (
        <CropPhotoModal
          src={cropSrc}
          failed={uploadFailed}
          onCancel={() => {
            setCropSrc(null)
            setUploadFailed(false)
          }}
          onRetry={pickFile}
          onFailed={() => setUploadFailed(true)}
          onSave={(dataUrl) => {
            setPhoto(dataUrl)
            setCropSrc(null)
          }}
        />
      )}
    </>
  )
}
