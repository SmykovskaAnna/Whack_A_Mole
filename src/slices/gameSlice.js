import { createSlice } from '@reduxjs/toolkit'

const storedResults = JSON.parse(localStorage.getItem('results')) || []

const initialState = {
  userId: '',
  gridSize: 3,
  speed: 'normal',
  timeLimit: 30,
  score: 0,
  results: storedResults,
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
      state.timeLimit = action.payload.timeLimit
    },
    setScore: (state, action) => {
      state.score = action.payload
    },
    saveResult: (state) => {
      const newResult = {
        userId: state.userId,
        score: state.score,
        timeLimit: state.timeLimit,
        date: new Date().toLocaleString(),
      }

      state.results.push(newResult)

      // Сортування
      state.results.sort((a, b) => b.score - a.score)

      // Зберігаємо в LocalStorage!
      localStorage.setItem('results', JSON.stringify(state.results))
    },
    resetGame: (state) => {
      state.score = 0
    },
    clearResults: (state) => {
      state.results = []
      localStorage.removeItem('results')
    }
  },
})

export const { setUserId, setSettings, setScore, saveResult, resetGame, clearResults } = gameSlice.actions
export default gameSlice.reducer
