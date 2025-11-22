import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import ShareButton from '../components/ShareButton'
import { exportReportToPDF } from '../utils/exportToPDF'
import './ViewReports.css'

function ViewReports() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [reports, setReports] = useState([])
  const [filterType, setFilterType] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Load reports from localStorage
    const storedReports = JSON.parse(localStorage.getItem('incidents') || '[]')
    // Sort by most recent first
    const sortedReports = storedReports.sort((a, b) => new Date(b.date) - new Date(a.date))
    setReports(sortedReports)
  }, [])

  const filteredReports = reports.filter(report => {
    const typeMatch = filterType === 'All' || report.type === filterType
    const statusMatch = filterStatus === 'All' || report.status === filterStatus
    const searchMatch = searchQuery === '' || 
      report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.place.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.description.toLowerCase().includes(searchQuery.toLowerCase())
    return typeMatch && statusMatch && searchMatch
  })

  const handleExportPDF = () => {
    exportReportToPDF(filteredReports)
  }

  const handleStatusChange = (reportId, newStatus) => {
    const updatedReports = reports.map(report => 
      report.id === reportId ? { ...report, status: newStatus } : report
    )
    setReports(updatedReports)
    localStorage.setItem('incidents', JSON.stringify(updatedReports))
  }

  const getUniqueTypes = () => {
    const types = [...new Set(reports.map(r => r.type))].sort()
    return types
  }

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#FF6B35'
      case 'medium': return '#FF6B35'
      case 'low': return '#228B22'
      default: return '#6c757d'
    }
  }

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
  }

  // Calculate statistics
  const totalReports = reports.length
  const pendingReports = reports.filter(r => r.status === 'pending').length
  const resolvedReports = reports.filter(r => r.status === 'resolved').length

  return (
    <div className="view-reports-page">
      {/* Back to Dashboard Button - Outside container, far left */}
      <div className="back-to-dashboard-outside">
        <button 
          type="button" 
          onClick={() => navigate('/')}
          className="btn-back-dashboard-outside"
        >
          <span className="btn-icon">🏠</span>
          <span>{t('backToDashboard')}</span>
        </button>
      </div>
      
      <div className="reports-container">
        <div className="reports-header">
          <h1 className="page-title">{t('incidentReports')}</h1>
          <div className="header-actions">
            <button 
              onClick={handleExportPDF}
              className="btn-export"
              title="Export to PDF"
            >
              📄 {t('export')}
            </button>
            <button 
              onClick={() => navigate('/report')} 
              className="btn-new-report"
            >
              + {t('newReport')}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <input
            type="text"
            placeholder={`🔍 ${t('searchPlaceholder')}`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="btn-clear-search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Statistics Dashboard */}
        <div className="statistics-dashboard">
          <div className="stat-card total">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <div className="stat-value">{totalReports}</div>
              <div className="stat-label">{t('totalReports')}</div>
            </div>
          </div>
          <div className="stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <div className="stat-value">{pendingReports}</div>
              <div className="stat-label">{t('pendingReports')}</div>
            </div>
          </div>
          <div className="stat-card resolved">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <div className="stat-value">{resolvedReports}</div>
              <div className="stat-label">{t('resolvedReports')}</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-section">
          <div className="filter-group">
            <label htmlFor="filter-type">{t('filterByType')}: </label>
            <select 
              id="filter-type"
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              className="filter-select"
            >
              <option value="All">{t('allTypes')}</option>
              {getUniqueTypes().map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="filter-status">{t('status')}: </label>
            <select 
              id="filter-status"
              value={filterStatus} 
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="All">{t('allStatus')}</option>
              <option value="pending">{t('pending')}</option>
              <option value="resolved">{t('resolved')}</option>
            </select>
          </div>
        </div>

        <div className="reports-count">
          {t('showing')} {filteredReports.length} {filteredReports.length !== 1 ? t('reports') : t('report')}
        </div>

        {filteredReports.length === 0 ? (
          <div className="no-reports">
            <div className="no-reports-icon">📋</div>
            <p>{t('noReports')}</p>
            <button 
              onClick={() => navigate('/report')} 
              className="btn-create-first"
            >
              {t('createFirst')}
            </button>
          </div>
        ) : (
          <div className="reports-grid">
            {filteredReports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-header">
                  <div className="report-badges">
                    <span 
                      className="incident-type"
                      style={{
                        borderLeft: `5px solid ${getPriorityColor(report.priority || 'medium')}`
                      }}
                    >
                      {report.type}
                    </span>
                    <span className={`status-badge ${report.status || 'pending'}`}>
                      {report.status === 'resolved' ? '✅' : '⏳'} {report.status === 'resolved' ? t('resolved') : t('pending')}
                    </span>
                  </div>
                  <span className="report-date">{report.timestamp}</span>
                </div>
                
                <div className="report-body">
                  {report.priority && (
                    <div className="priority-indicator">
                      <strong>{getPriorityIcon(report.priority)} {t('priority')}: {t(report.priority)}</strong>
                    </div>
                  )}
                  
                  <p className="report-description">{report.description}</p>
                  
                  {report.audioRecord && (
                    <div className="audio-player-container">
                      <audio controls src={report.audioRecord} style={{width: '100%'}} />
                      <small>🎙️ {t('voiceRecordingAvailable')}</small>
                    </div>
                  )}
                  
                  {report.image && (
                    <div className="report-image-container">
                      <img src={report.image} alt="Report" className="report-image" />
                    </div>
                  )}
                  
                  <div className="report-location">
                    <div className="location-row">
                      <strong>📍 {t('place')}:</strong> <span>{report.place}</span>
                    </div>
                    {report.address && (
                      <div className="location-row">
                        <strong>🏠 {t('address')}:</strong> <span>{report.address}</span>
                      </div>
                    )}
                  </div>
                  
                  {report.name && (
                    <div className="report-meta">
                      <strong>{t('reportedBy')}:</strong> {report.name}
                    </div>
                  )}
                </div>

                  <div className="report-actions">
                  <ShareButton report={report} />
                  <div className="auto-status-info">
                    {report.status === 'pending' ? `⏳ ${t('autoPending')}` : `✅ ${t('autoResolved')}`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ViewReports
