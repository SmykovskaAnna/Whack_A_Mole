import React from 'react'
import styles from './Hole.module.css'
import Mole from './Mole'

// Тепер приймає hasMole та onClick
export default function Hole({ index, hasMole, onClick }) {
  return (
    <div
      className={styles.hole}
      role="button"
      aria-label={`hole-${index}`}
      onClick={onClick}
    >
      {/* Кріт показується лише якщо hasMole === true */}
      {hasMole && <Mole />}
    </div>
  )
}
