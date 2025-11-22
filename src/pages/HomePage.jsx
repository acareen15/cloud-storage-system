import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './HomePage.css'

function HomePage() {
  const { t } = useLanguage()
  // State for PWA install prompt
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [showInstall, setShowInstall] = useState(false)

  useEffect(() => {
    // Listen for install prompt
    const handler = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstall(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      deferredPrompt.userChoice.then(() => setShowInstall(false))
    }
  }

  return (
    <div className="homepage">
      <div className="homepage-container">
        {/* Hero Section */}
        <div className="hero">
          <h1 className="title">{t('title')}</h1>
          <p className="subtitle">{t('subtitle')}</p>
          <div className="welcome-message">
            <h2>{t('welcomeTitleText')}</h2>
            <div className="motto-hero">{t('mottoHero')}</div>
            <p>{t('welcomeDesc')}</p>
          </div>
          {/* Install app button (PWA prompt) */}
          {showInstall && (
            <button onClick={handleInstallClick} style={{marginTop: 20, padding: '1rem 2rem', fontSize: '1.1rem', borderRadius: 8, background: '#1A73E8', color: 'white', border: 'none', cursor:'pointer', fontWeight: 600}}>
              📥 Install App
            </button>
          )}
        </div>
        {/* Action Cards - Report Issue First */}
        <div className="action-cards">
          <Link to="/report" className="card report-card primary-action">
            <div className="card-icon">📝</div>
            <h2>{t('reportCardTitle')}</h2>
            <p>{t('reportCardDesc')}</p>
            <div className="card-arrow">→</div>
          </Link>

          <Link to="/reports" className="card view-card secondary-action">
            <div className="card-icon">📋</div>
            <h2>{t('viewCardTitle')}</h2>
            <p>{t('viewCardDesc')}</p>
            <div className="card-arrow">→</div>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default HomePage
