import React from 'react'
import styles from './Grid.module.css'
import Hole from './Hole'

export default function Grid({ rows = 3, cols = 3, moles = [], onMoleClick }) {
  const total = rows * cols
  const holes = Array.from({ length: total }, (_, i) => i)

  return (
    <div
      className={styles.grid}
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {holes.map(i => (
        <Hole
          key={i}
          index={i}
          hasMole={moles[i]}           // показати чи є кріт
          onClick={() => onMoleClick && onMoleClick(i)} // реакція на клік
        />
      ))}
    </div>
  )
}
