import React from 'react'
import styles from './ScoreDisplay.module.css'

export default function ScoreDisplay({ score = 0 }){
return (
<div className={styles.scoreCard}>
<div className={styles.label}>Score</div>
<div className={styles.value}>{score}</div>
</div>
)
}