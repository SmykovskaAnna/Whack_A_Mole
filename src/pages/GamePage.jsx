import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Formik, Form, Field } from 'formik'
import * as Yup from 'yup'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'
import useGameLogic from '../hooks/GameLogic'
import { setSettings, setScore, saveResult } from '../slices/gameSlice'

const SettingsSchema = Yup.object().shape({
  gridSize: Yup.number().oneOf([3, 4]).required(),
  speed: Yup.string().oneOf(['slow', 'normal', 'fast']).required(),
  timeLimit: Yup.number().min(10).max(120).required(),
})

export default function GamePage() {
  const { userId, gridSize, speed, score, timeLimit } = useSelector((state) => state.game)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [gameStarted, setGameStarted] = useState(false)

  const moleSpeed = speed === 'fast' ? 400 : speed === 'slow' ? 1000 : 700

  const { time, moles, hitMole } = useGameLogic(
    gridSize,
    timeLimit, // используем выбранный таймер
    () => handleFinish(),
    moleSpeed
  )

  const handleFinish = () => {
    setGameStarted(false)
    dispatch(saveResult())
    navigate(`/user/${userId}/result`)
  }

  return (
    <div className={styles.page}>
      {!gameStarted ? (
        <div className={styles.settingsContainer}>
          <h2>Game Settings</h2>
          <Formik
            initialValues={{ gridSize, speed, timeLimit }}
            validationSchema={SettingsSchema}
            onSubmit={(values) => {
              dispatch(setSettings(values))
              setGameStarted(true)
            }}
          >
            {() => (
              <Form className={styles.form}>
                <label>
                  Grid Size:
                  <Field as="select" name="gridSize" className={styles.select}>
                    <option value={3}>3 × 3</option>
                    <option value={4}>4 × 4</option>
                  </Field>
                </label>
                <label>
                  Speed:
                  <Field as="select" name="speed" className={styles.select}>
                    <option value="slow">Slow</option>
                    <option value="normal">Normal</option>
                    <option value="fast">Fast</option>
                  </Field>
                </label>
                <label>
                  Time Limit (seconds):
                  <Field type="number" name="timeLimit" min={10} className={styles.select} />
                </label>
                <button type="submit" className={styles.startBtn}>Start Game</button>
              </Form>
            )}
          </Formik>
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <ScoreDisplay score={score} />
            <Timer time={time} />
          </div>
          <Grid rows={gridSize} cols={gridSize} moles={moles} onMoleClick={hitMole} />
          <div className={styles.footer}>
            <p className={styles.hint}>
              Player: {userId} | Grid: {gridSize}×{gridSize} | Speed: {speed} | Time: {timeLimit}s
            </p>
            <button className={styles.finish} onClick={handleFinish}>END</button>
          </div>
        </>
      )}
    </div>
  )
}
