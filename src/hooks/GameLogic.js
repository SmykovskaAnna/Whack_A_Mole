import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setScore } from '/src/store/slices/gameSlice'
import useTimer from './TimerLogic'
import useMoles from './MoleLogic'

/**
 * 
 *
 * @param {number} gridSize
 * @param {number} gameDuration 
 * @param {function} onFinish
 * @param {number} moleSpeed
 */
export default function useGameLogic(gridSize, gameDuration, onFinish, moleSpeed) {
  const dispatch = useDispatch()
  const score = useSelector((state) => state.game.score)

  const safeGameDuration = Math.max(gameDuration, 10)
  const { time, startTimer, stopTimer } = useTimer(safeGameDuration, onFinish)


  const { moles, showRandomMole, hideMole } = useMoles(gridSize)

  useEffect(() => {
    stopTimer()
    startTimer()
  }, [gameDuration]) 

  useEffect(() => {
    const moleInterval = setInterval(showRandomMole, moleSpeed)
    return () => clearInterval(moleInterval)
  }, [gridSize, moleSpeed, showRandomMole])

  const hitMole = (id) => {
    if (moles[id]) {
      dispatch(setScore(score + 1))
      hideMole(id)
    }
  }

  return { score, time, moles, hitMole }
}
