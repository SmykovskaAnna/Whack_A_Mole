import React from 'react'
import Button from '../components/Button'
import styles from './StartPage.module.css'

export default function StartPage({ onStart }){
return (
<div className={styles.page}>
<div className={styles.card}>
<h1 className={styles.title}>Whack-a-Mole</h1>
<p className={styles.subtitle}>Hit the moles as fast as you can!</p>
<Button className={styles.startBtn} onClick={onStart}>START</Button>
</div>
</div>
)
}