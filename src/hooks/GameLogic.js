import { useState, useEffect } from 'react';
import useTimer from './TimerLogic';
import useMoles from './MoleLogic';

export default function useGameLogic(gridSize, gameDuration, onFinish, moleSpeed) {
  const [score, setScore] = useState(0);
  const { time, startTimer, stopTimer } = useTimer(gameDuration, onFinish);
  const { moles, showRandomMole, hideMole } = useMoles(gridSize);

  useEffect(() => {
    startTimer();
    const moleInterval = setInterval(showRandomMole, moleSpeed);
    return () => clearInterval(moleInterval);
  }, [gridSize, moleSpeed]);

  const hitMole = (id) => {
    if (moles[id]) {
      setScore((s) => s + 1);
      hideMole(id);
    }
  };

  return { score, time, moles, hitMole };
}
