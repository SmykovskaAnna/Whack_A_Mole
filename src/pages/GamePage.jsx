import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import styles from './GamePage.module.css'
import Grid from '../components/Grid'
import ScoreDisplay from '../components/ScoreDisplay'
import Timer from '../components/Timer'
import useGameLogic from '../hooks/GameLogic'
import SettingsForm from '../components/SettingsForm'
import ModalPortal, { ModalButtons } from '../components/ModalPortal.jsx'

import { setSettings, setScore, startGame, endGame, resetGame } from '../store/slices/gameSlice'
import { saveResult } from '../store/slices/resultsSlice'

export default function GamePage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const userId = useSelector((state) => state.user.userId)
  const { settings, score: storedScore, isRunning } = useSelector((state) => state.game)

  const savedSettings = (() => {
    try {
      return JSON.parse(localStorage.getItem('whack_settings') || 'null')
    } catch {
      return null
    }
  })()

  const initialSettings = {
    gridSize: savedSettings?.gridSize ?? settings.gridSize,
    speed: savedSettings?.speed ?? settings.speed,
    timeLimit: savedSettings?.timeLimit ?? settings.timeLimit,
  }

  const [localSettings, setLocalSettings] = useState(initialSettings)
  const [gameOverModal, setGameOverModal] = useState(false)

  const moleSpeed = localSettings.speed === 'fast' ? 400 : localSettings.speed === 'slow' ? 1000 : 700

  const onFinish = () => {
    dispatch(endGame())
    dispatch(saveResult({
      userId,
      score: storedScore,
      timeLimit: localSettings.timeLimit,
      date: new Date().toLocaleString(),
    }))
    setGameOverModal(true)
  }

  const { time, moles, hitMole } = useGameLogic(
    localSettings.gridSize,
    localSettings.timeLimit,
    onFinish,
    moleSpeed
  )

  useEffect(() => {
    localStorage.setItem('whack_settings', JSON.stringify(localSettings))
  }, [localSettings])

  const handleSettingsSubmit = (values) => {
    dispatch(setSettings(values))
    setLocalSettings(values)
    dispatch(setScore(0))
    dispatch(startGame())
  }

  const handleModalRestartSettings = () => {
    setGameOverModal(false)
    dispatch(resetGame())
  }

  const handleModalGoToResults = () => {
    setGameOverModal(false)
    navigate(`/user/${userId}/results`)
  }

  return (
    <div className={styles.page}>
      {!isRunning ? (
        <div className={styles.settingsContainer}>
          <h2>Game Settings</h2>
          <SettingsForm
            initialValues={localSettings}
            onSubmit={handleSettingsSubmit}
          />
        </div>
      ) : (
        <>
          <div className={styles.header}>
            <ScoreDisplay score={storedScore} />
            <Timer time={time} />
          </div>
          <Grid rows={localSettings.gridSize} cols={localSettings.gridSize} moles={moles} onMoleClick={hitMole} />
          <div className={styles.footer}>
            <p className={styles.hint}>
              Player: {userId} | Grid: {localSettings.gridSize}×{localSettings.gridSize} | Speed: {localSettings.speed} | Time: {localSettings.timeLimit}s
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
              onChangeSettings={handleModalRestartSettings}
              onGoToResults={handleModalGoToResults}
            />
          </div>
        </ModalPortal>
      )}
    </div>
  )
}
