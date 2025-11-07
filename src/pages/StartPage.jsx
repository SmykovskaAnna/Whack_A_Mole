import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './StartPage.module.css'
import Button from '../components/Button'

export default function StartPage() {
  const [userId, setUserId] = useState('')
  const navigate = useNavigate()

  const handleStart = () => {
    if (userId.trim()) {
      navigate(`/user/${userId}/game`)
    } else {
      alert('Please enter your user ID!')
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Whack-a-Mole</h1>
        <input
          className={styles.input}
          type="text"
          placeholder="Enter your user ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <Button className={styles.startButton} onClick={handleStart}>
          START
        </Button>
      </div>
    </div>
  )
}
