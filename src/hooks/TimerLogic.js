import { useState, useEffect } from 'react';

export default function useTimer(duration, onFinish) {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    if (time <= 0) {
      onFinish();
      return;
    }
    const t = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(t);
  }, [time]);

  const startTimer = () => setTime(duration);
  const stopTimer = () => setTime(0);

  return { time, startTimer, stopTimer };
}
