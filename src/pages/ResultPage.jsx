import React from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import styles from './ResultPage.module.css'
import Button from '../components/Button'

export default function ResultPage() {
  const { userId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const score = location.state?.score || 0

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Game Over</h2>
        <p className={styles.score}>
          {userId}, your score: <strong>{score}</strong>
        </p>
        <Button onClick={() => navigate('/')}>Back to Start</Button>
      </div>
    </div>
  )
}
