import React from 'react'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'

// Placeholder page: no gameplay logic yet
export default function GamePage({ onFinish }){
const dummyScore = 0
const dummyTime = 30

return (
<div className={styles.page}>
<div className={styles.header}>
<ScoreDisplay score={dummyScore} />
<Timer time={dummyTime} />
</div>

<Grid rows={3} cols={3} />

<div className={styles.footer}>
<p className={styles.hint}>Placeholder: game logic not implemented.</p>
<button className={styles.finish} onClick={() => onFinish(dummyScore)}>End (placeholder)</button>
</div>
</div>
)
}