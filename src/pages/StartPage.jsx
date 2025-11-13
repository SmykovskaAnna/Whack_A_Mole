import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setUserId } from '../slices/gameSlice'
import styles from './StartPage.module.css'
import Button from '../components/Button'

export default function StartPage() {
  const [input, setInput] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleStart = () => {
    if (input.trim()) {
      dispatch(setUserId(input))
      navigate(`/user/${input}/game`)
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