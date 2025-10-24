import React, { useState } from 'react'
import { Formik, Form, Field } from 'formik'
import * as Yup from 'yup'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'
import useGameLogic from '../hooks/GameLogic'

const SettingsSchema = Yup.object().shape({
  gridSize: Yup.number().oneOf([3, 4]).required(),
  speed: Yup.string().oneOf(['slow', 'normal', 'fast']).required()
})

export default function GamePage({ onFinish }) {
  const [gameStarted, setGameStarted] = useState(false)
  const [settings, setSettings] = useState({
    gridSize: Number(localStorage.getItem('gridSize')) || 3,
    speed: localStorage.getItem('speed') || 'normal'
  })

  // Швидкість з налаштувань
  const moleSpeed =
    settings.speed === 'fast'
      ? 400
      : settings.speed === 'slow'
      ? 1000
      : 700

  const { score, time, moles, hitMole } = useGameLogic(
    settings.gridSize,
    30,
    () => handleFinish(),
    moleSpeed,
  )

  const handleFinish = () => {
    setGameStarted(false)
    onFinish(score)
  }

  return (
    <div className={styles.page}>
      {!gameStarted ? (
        // ======= Форма налаштувань =======
        <div className={styles.settingsContainer}>
          <h2>Game Settings ⚙️</h2>

          <Formik
            initialValues={settings}
            validationSchema={SettingsSchema}
            onSubmit={(values) => {
              setSettings(values)
              localStorage.setItem('gridSize', values.gridSize)
              localStorage.setItem('speed', values.speed)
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

                <button type="submit" className={styles.startBtn}>
                  Start Game
                </button>
              </Form>
            )}
          </Formik>
        </div>
      ) : (
        // ======= Ігрове поле =======
        <>
          <div className={styles.header}>
            <ScoreDisplay score={score} />
            <Timer time={time} />
          </div>

          <Grid
            rows={settings.gridSize}
            cols={settings.gridSize}
            moles={moles}
            onMoleClick={hitMole}
          />

          <div className={styles.footer}>
            <p className={styles.hint}>
              Grid: {settings.gridSize}×{settings.gridSize} | Speed: {settings.speed}
            </p>
            <button className={styles.finish} onClick={handleFinish}>
              END
            </button>
          </div>
        </>
      )}
    </div>
  )
}
