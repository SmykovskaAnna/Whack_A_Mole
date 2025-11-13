import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  userId: '',
  gridSize: 3,
  speed: 'normal',
  timeLimit: 30, // добавляем таймер по умолчанию
  score: 0,
  results: [],
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setUserId: (state, action) => {
      state.userId = action.payload
    },
    setSettings: (state, action) => {
      state.gridSize = action.payload.gridSize
      state.speed = action.payload.speed
      state.timeLimit = action.payload.timeLimit // сохраняем таймер
    },
    setScore: (state, action) => {
      state.score = action.payload
    },
    saveResult: (state) => {
      state.results.push({
        userId: state.userId,
        score: state.score,
        timeLimit: state.timeLimit,
        date: new Date().toLocaleString(),
      })
    },
    resetGame: (state) => {
      state.score = 0
    },
  },
})

export const { setUserId, setSettings, setScore, saveResult, resetGame } = gameSlice.actions
export default gameSlice.reducer
