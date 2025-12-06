import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'
import useGameLogic from '../hooks/GameLogic'
import { setSettings, setScore, saveResult } from '../slices/gameSlice'
import SettingsForm from '../components/SettingsForm'
import ModalPortal, { ModalButtons } from '/src/components/ModalPortal.jsx'

export default function GamePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { userId, gridSize: storedGridSize, speed: storedSpeed, score: storedScore, timeLimit: storedTimeLimit } = useSelector((state) => state.game)

  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem('whack_settings') || 'null')
    } catch (e) {
      return null
    }
  })()

  const initialSettings = {
    gridSize: saved?.gridSize ?? storedGridSize ?? 3,
    speed: saved?.speed ?? storedSpeed ?? 'normal',
    timeLimit: saved?.timeLimit ?? storedTimeLimit ?? 30,
  }

  const [gameStarted, setGameStarted] = useState(false)
  const [settings, setLocalSettings] = useState(initialSettings)
  const [gameOverModal, setGameOverModal] = useState(false)
  const [lastScore, setLastScore] = useState(0)

  const moleSpeed = settings.speed === 'fast' ? 400 : settings.speed === 'slow' ? 1000 : 700

  const onFinish = () => {
    setGameStarted(false)
    dispatch(saveResult())
    setLastScore(storedScore)
    setGameOverModal(true)
  }

  const { time, moles, hitMole } = useGameLogic(
    settings.gridSize,
    settings.timeLimit,
    onFinish,
    moleSpeed
  )

  useEffect(() => {
    localStorage.setItem('whack_settings', JSON.stringify(settings))
  }, [settings])

  const handleSettingsSubmit = (values) => {
    dispatch(setSettings(values))
    setLocalSettings(values)
    setGameStarted(true)
    dispatch(setScore(0))
  }

  const handleModalRestartSettings = () => {
    setGameOverModal(false)
  }

  const handleModalGoToResults = () => {
    setGameOverModal(false)
    navigate(`/user/${userId}/results`)
  }

  return (
    <div className={styles.page}>
      {!gameStarted ? (
        <div className={styles.settingsContainer}>
          <h2>Game Settings</h2>
          <SettingsForm
            initialValues={settings}
            onSubmit={(values) => {
              handleSettingsSubmit(values)
            }}
          />
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <ScoreDisplay score={storedScore} />
            <Timer time={time} />
          </div>
          <Grid rows={settings.gridSize} cols={settings.gridSize} moles={moles} onMoleClick={hitMole} />
          <div className={styles.footer}>
            <p className={styles.hint}>
              Player: {userId} | Grid: {settings.gridSize}×{settings.gridSize} | Speed: {settings.speed} | Time: {settings.timeLimit}s
            </p>
            <button className={styles.finish} onClick={onFinish}>END</button>
          </div>
        </>
      )}

      {gameOverModal && (
  <ModalPortal onClose={() => setGameOverModal(false)}>
    <div className={styles.modalContent}>
      <h2>Round finished</h2>
      <p>Your score: <strong>{storedScore}</strong></p>
      <ModalButtons
        onChangeSettings={() => { handleModalRestartSettings(); setGameStarted(false) }}
        onGoToResults={handleModalGoToResults}
      />
    </div>
  </ModalPortal>
)}

    </div>
  )
}
