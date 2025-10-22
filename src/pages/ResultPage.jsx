import React from 'react'
import styles from './ResultPage.module.css'
import Button from '../components/Button'

export default function ResultPage({ score = 0, onRestart }){
return (
<div className={styles.page}>
<div className={styles.card}>
<h2 className={styles.title}>Game Over</h2>
<p className={styles.score}>Your score: <strong>{score}</strong></p>
<Button onClick={onRestart}>Back to Start</Button>
</div>
</div>
)
}