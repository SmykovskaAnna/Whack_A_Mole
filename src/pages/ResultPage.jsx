import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import styles from './ResultPage.module.css'
import Button from '../components/Button'
import { resetGame } from '../store/slices/gameSlice'

export default function ResultPage() {
  const userId = useSelector((state) => state.user.userId)
  const score = useSelector((state) => state.game.score)
  const results = useSelector((state) => state.results.list)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handlePlayAgain = () => {
    dispatch(resetGame())
    navigate(`/user/${userId}/game`)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Game Over</h2>

        <p className={styles.score}>
          {userId}, your score: <strong>{score}</strong>
        </p>

        <h3 className={styles.subtitle}>Leaderboard</h3>
        
        <div className={styles.resultsContainer}>
          {results.length === 0 ? (
            <p className={styles.noResults}>No previous results yet</p>
          ) : (
            results.map((r, i) => (
              <div key={i} className={styles.resultRow}>
                <div className={styles.resultLeft}>
                  <span className={styles.playerName}>{r.userId}</span>
                  <div className={styles.resultMeta}>
                    <span>⏱ {r.timeLimit}s</span>
                    <span className={styles.divider}>•</span>
                    <span>{r.date}</span>
                  </div>
                </div>
                <div className={styles.resultRight}>
                  <span className={styles.scoreLabel}>Score</span>
                  <span className={styles.scoreValue}>{r.score}</span>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.buttonWrapper}>
          <Button onClick={handlePlayAgain}>Play Again</Button>
        </div>
      </div>
    </div>
  )
}
