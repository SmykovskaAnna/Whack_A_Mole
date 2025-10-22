import React, { useState } from 'react'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'
import useGameLogic from '../hooks/GameLogic'

export default function GamePage({ onFinish }) {
  const [gridSize, setGridSize] = useState(3);
  const { score, time, moles, hitMole } = useGameLogic(gridSize, 30, () => onFinish(score));

  const toggleGridSize = () => {
    setGridSize(prev => (prev === 3 ? 4 : 3));
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <ScoreDisplay score={score} />
        <Timer time={time} />
      </div>

      <Grid rows={gridSize} cols={gridSize} moles={moles} onMoleClick={hitMole} />

      <div className={styles.footer}>
        <p className={styles.hint}>Grid size: {gridSize}x{gridSize}</p>
        <button className={styles.toggle} onClick={toggleGridSize}>
          Switch to {gridSize === 3 ? '4x4' : '3x3'}
        </button>
        <div></div>
        <button className={styles.finish} onClick={() => onFinish(score)}>
          END
        </button>
      </div>
    </div>
  );
}
