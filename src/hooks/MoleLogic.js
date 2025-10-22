import { useState } from 'react';

export default function useMoles(gridSize) {
  const total = gridSize * gridSize;
  const [moles, setMoles] = useState(Array(total).fill(false));

  const showRandomMole = () => {
    const index = Math.floor(Math.random() * total);
    setMoles((prev) => {
      const newMoles = [...prev];
      newMoles[index] = true;
      return newMoles;
    });
    setTimeout(() => hideMole(index), 700);
  };

  const hideMole = (index) => {
    setMoles((prev) => {
      const newMoles = [...prev];
      newMoles[index] = false;
      return newMoles;
    });
  };

  return { moles, showRandomMole, hideMole };
}
