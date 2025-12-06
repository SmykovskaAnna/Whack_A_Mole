import React from 'react'
import { createPortal } from 'react-dom'
import styles from './ModalPortal.module.css'

export default function ModalPortal({ children, onClose }) {
  const root = document.getElementById('modal-root')
  if (!root) return null

  return createPortal(
    <div className={styles.overlay} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    root
  )
}

export function ModalButtons({onChangeSettings, onGoToResults }) {
  return (
    <div className={styles.modalButtons}>
      <button onClick={onChangeSettings}>Change Settings</button>
      <button onClick={onGoToResults}>Go to Results</button>
    </div>
  )
}
