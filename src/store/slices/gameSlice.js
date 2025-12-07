import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  settings: {
    gridSize: 3,
    speed: 'normal',
    timeLimit: 30,
  },
  score: 0,
  timeLeft: 30,
  isRunning: false,
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setSettings: (state, action) => {
      state.settings = { ...state.settings, ...action.payload }
      state.timeLeft = action.payload.timeLimit ?? state.timeLeft
    },
    setScore: (state, action) => {
      state.score = action.payload
    },
    startGame: (state) => {
      state.isRunning = true
    },
    endGame: (state) => {
      state.isRunning = false
    },
    tick: (state) => {
      if (state.timeLeft > 0) state.timeLeft -= 1
    },
    resetGame: (state) => {
      state.score = 0
      state.timeLeft = state.settings.timeLimit
      state.isRunning = false
    }
  },
})

export const { setSettings, setScore, startGame, endGame, tick, resetGame } = gameSlice.actions
export default gameSlice.reducer
