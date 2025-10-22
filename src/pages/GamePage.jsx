import React, { useState } from 'react'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'

export default function GamePage({ onFinish }) {
  const [gridSize, setGridSize] = useState({ rows: 3, cols: 3 })
  const dummyScore = 0
  const dummyTime = 30

  const toggleGridSize = () => {
    setGridSize(prev =>
      prev.rows === 3 ? { rows: 4, cols: 4 } : { rows: 3, cols: 3 }
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <ScoreDisplay score={dummyScore} />
        <Timer time={dummyTime} />
      </div>

      <Grid rows={gridSize.rows} cols={gridSize.cols} />

      <div className={styles.footer}>
        <p className={styles.hint}>Grid size: {gridSize.rows}x{gridSize.cols}</p>
        <button className={styles.toggle} onClick={toggleGridSize}>
          Switch to {gridSize.rows === 3 ? '4x4' : '3x3'}
        </button>
        <div></div>
        <button className={styles.finish} onClick={() => onFinish(dummyScore)}>
          END
        </button>
      </div>
    </div>
  )
}
