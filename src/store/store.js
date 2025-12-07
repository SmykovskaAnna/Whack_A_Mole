import { configureStore } from '@reduxjs/toolkit'
import userReducer from './slices/userSlice'
import gameReducer from './slices/gameSlice'
import resultsReducer from './slices/resultsSlice'

export const store = configureStore({
  reducer: {
    user: userReducer,
    game: gameReducer,
    results: resultsReducer,
  },
})
