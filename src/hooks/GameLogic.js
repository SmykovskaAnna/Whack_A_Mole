import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setScore } from '../slices/gameSlice'
import useTimer from './TimerLogic'
import useMoles from './MoleLogic'

/**
 * Основная логика игры
 *
 * @param {number} gridSize - размер сетки (3 или 4)
 * @param {number} gameDuration - длительность игры в секундах
 * @param {function} onFinish - колбек после завершения игры
 * @param {number} moleSpeed - скорость появления кротов (мс)
 */
export default function useGameLogic(gridSize, gameDuration, onFinish, moleSpeed) {
  const dispatch = useDispatch()
  const score = useSelector((state) => state.game.score)

  // Таймер игры
  const safeGameDuration = Math.max(gameDuration, 10) // запрещаем меньше 10
  const { time, startTimer, stopTimer } = useTimer(safeGameDuration, onFinish)


  // Логика кротов
  const { moles, showRandomMole, hideMole } = useMoles(gridSize)

  // Запуск таймера при старте игры
  useEffect(() => {
    stopTimer()      // остановим предыдущий таймер (если был)
    startTimer()     // стартуем новый с gameDuration
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameDuration]) // запускаем эффект при изменении длительности

  // Интервал появления кротов
  useEffect(() => {
    const moleInterval = setInterval(showRandomMole, moleSpeed)
    return () => clearInterval(moleInterval)
  }, [gridSize, moleSpeed, showRandomMole])

  // Клик по кроту
  const hitMole = (id) => {
    if (moles[id]) {
      dispatch(setScore(score + 1))
      hideMole(id)
    }
  }

  return { score, time, moles, hitMole }
}
