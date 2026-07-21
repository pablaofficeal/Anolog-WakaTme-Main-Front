import { useState } from 'react'
import { getBackendUrl, getCookie, readJsonCookie } from '../../lib/useApi'
import ExportConfirmModal from './ExportConfirmModal'

function ButtonExportsActivity() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [checked, setChecked] = useState(false)

  const handleClose = () => {
    setShowModal(false)
    setChecked(false)
  }

  const doExport = async () => {
    setIsLoading(true)
    setError('')

    try {
      const token = getCookie('auth_token')
      const user = readJsonCookie<Record<string, unknown>>('user')
      const headers = new Headers()

      headers.set('ngrok-skip-browser-warning', 'true')
      if (token) headers.set('Authorization', `Bearer ${token}`)
      if (user?.id != null) headers.set('id', String(user.id))

      const response = await fetch(`${getBackendUrl()}/api/export/my-activity-data`, {
        method: 'GET',
        headers,
        credentials: 'include',
      })

      if (!response.ok) throw new Error(`Export failed (${response.status})`)

      const blob = await response.blob()
      const blobUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = blobUrl
      link.download = 'activity-data.json'
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(blobUrl)
      handleClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Export failed')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <button
        className="settings-export-btn"
        onClick={() => setShowModal(true)}
        disabled={isLoading}
      >
        Export
      </button>
      {error ? <p className="settings-export-error">{error}</p> : null}
      <ExportConfirmModal
        isOpen={showModal}
        title="Export Activity Data?"
        description="Are you sure you want to export your activity data? This includes your full coding history."
        onConfirm={doExport}
        onCancel={handleClose}
        isLoading={isLoading}
        checked={checked}
        onChange={setChecked}
        disabled={isLoading}
      />
    </>
  )
}

export default ButtonExportsActivity