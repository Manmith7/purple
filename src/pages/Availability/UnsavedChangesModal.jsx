import Modal from '../../components/Modal.jsx'

// "Save changes to availability?" — shown when leaving the page (C41) or switching to Pricing (C42).
export default function UnsavedChangesModal({ toTab, saving, onDiscard, onSave, onStay }) {
  return (
    <Modal size="sm" onClose={onStay} labelledBy="unsaved-title">
      <div className="modal__titles">
        <h2 className="modal__title modal__title--sm" id="unsaved-title">
          Save changes to availability?
        </h2>
        <p className="unsaved__text">
          {toTab
            ? 'You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.'
            : 'You changed your weekly hours. If you leave now, these changes won’t be saved.'}
        </p>
      </div>
      <div className="unsaved__actions">
        <button type="button" className="d-btn d-btn--lg" onClick={onDiscard} disabled={saving}>
          Discard
        </button>
        <button type="button" className={`d-btn d-btn--lg d-btn--dark ${saving ? 'avail__save--saving' : ''}`} onClick={onSave} disabled={saving}>
          {saving ? 'Saving…' : toTab ? 'Save availability' : 'Save and leave'}
        </button>
      </div>
      <button type="button" className="unsaved__stay" onClick={onStay}>
        {toTab ? 'Stay on Availability' : 'Keep editing'}
      </button>
    </Modal>
  )
}
