import { createSlice } from '@reduxjs/toolkit'

const loadResults = () => {
  try {
    const stored = localStorage.getItem('results')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const initialState = {
  list: loadResults(),
}

const resultsSlice = createSlice({
  name: 'results',
  initialState,
  reducers: {
    saveResult: (state, action) => {
      state.list.push(action.payload)
      state.list.sort((a, b) => b.score - a.score)
      localStorage.setItem('results', JSON.stringify(state.list))
    },
    clearResults: (state) => {
      state.list = []
      localStorage.removeItem('results')
    }
  },
})

export const { saveResult, clearResults } = resultsSlice.actions
export default resultsSlice.reducer
