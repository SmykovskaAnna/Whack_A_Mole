import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import StartPage from './pages/StartPage'
import GamePage from './pages/GamePage'
import ResultPage from './pages/ResultPage'

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Головна сторінка — введення userId */}
          <Route path="/" element={<StartPage />} />

          {/* Ігрова сторінка з динамічним id */}
          <Route path="/user/:userId/game" element={<GamePage />} />

          {/* Результати гри */}
          <Route path="/user/:userId/result" element={<ResultPage />} />

          {/* Якщо сторінки не знайдено */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  )
}
