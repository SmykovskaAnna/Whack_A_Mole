import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import styles from './StartPage.module.css'
import Button from '../components/Button'

import { setUserId } from '../store/slices/userSlice'
import { resetGame, setScore, setSettings } from '../store/slices/gameSlice'

export default function StartPage() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleStart = () => {
    const trimmed = input.trim()
    if (!trimmed) {
      alert('Please enter your user ID!')
      return
    }

    dispatch(setUserId(trimmed))
    dispatch(resetGame())
    dispatch(setScore(0))
    
    dispatch(setSettings({
      gridSize: 3,
      speed: 'normal',
      timeLimit: 30,
    }))

    navigate(`/user/${trimmed}/game`)
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Whack-a-Mole</h1>

        <input
          className={styles.input}
          type="text"
          placeholder="Enter your user ID"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <Button className={styles.startButton} onClick={handleStart}>
          START
        </Button>
      </div>
    </div>
  )
}
