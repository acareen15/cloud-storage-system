import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext'
import LanguageSelector from './components/LanguageSelector'
import HomePage from './pages/HomePage'
import ReportIncident from './pages/ReportIncident'
import ViewReports from './pages/ViewReports'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="app">
          <LanguageSelector />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/report" element={<ReportIncident />} />
            <Route path="/reports" element={<ViewReports />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App

