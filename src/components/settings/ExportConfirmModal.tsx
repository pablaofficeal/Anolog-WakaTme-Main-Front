import Checkbox from "./Checs"

type Props = {
  isOpen: boolean
  title: string
  description: string
  onConfirm: () => void
  onCancel: () => void
  isLoading: boolean
  checked: boolean
  disabled: boolean
  onChange: (checked: boolean) => void
}

function ExportConfirmModal({ isOpen, title, description, onConfirm, onCancel, isLoading, checked, disabled, onChange }: Props) {
  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-desc">{description}</p>
        <div className="modal-checkbox-container">
          <Checkbox
            checked={checked}
            disabled={disabled}
            onChange={onChange}
          />
        </div>
        <div className="modal-actions">
          <button
            className="modal-btn modal-btn-cancel"
            onClick={onCancel}
            disabled={isLoading}
            
          >
            Cancel
          </button>
          <button
            className="modal-btn modal-btn-confirm"
            onClick={onConfirm}
            disabled={isLoading || !checked}
          >
            {isLoading ? 'Exporting...' : 'Export'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExportConfirmModal