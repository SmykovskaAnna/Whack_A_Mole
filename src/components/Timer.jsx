import React from 'react'
import styles from './Timer.module.css'

export default function Timer({ time = 30 }){
return (
<div className={styles.timer}>
<div className={styles.label}>Time</div>
<div className={styles.value}>{time}s</div>
</div>
)
}