import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import './ReportIncident.css'

function ReportIncident() {
  const navigate = useNavigate()
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({
    type: '',
    description: '',
    place: '',
    address: '',
    name: '',
    priority: 'medium',
    image: null,
    imagePreview: null,
    isAnonymous: false
  })

  const [listeningField, setListeningField] = useState(null)
  const [formProgress, setFormProgress] = useState(0)
  const [formErrors, setFormErrors] = useState({})

  // Calculate form progress
  useEffect(() => {
    const fields = ['type', 'description', 'place', 'address', 'priority']
    const filledFields = fields.filter(field => {
      if (field === 'type') return formData.type !== ''
      if (field === 'description') return formData.description.trim() !== ''
      if (field === 'place') return formData.place.trim() !== ''
      if (field === 'address') return formData.address.trim() !== ''
      if (field === 'priority') return formData.priority !== ''
      return false
    }).length
    
    setFormProgress((filledFields / fields.length) * 100)
  }, [formData])

  // Form validation
  const validateForm = () => {
    const errors = {}
    
    if (!formData.type) errors.type = t('validateSelectType')
    if (!formData.description.trim()) errors.description = t('validateEnterDescription')
    if (!formData.place.trim()) errors.place = t('validateEnterLocation')
    if (!formData.address.trim()) errors.address = t('validateEnterAddress')
    if (!formData.priority) errors.priority = t('validateSelectPriority')
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, files, type, checked } = e.target
    
    if (type === 'checkbox') {
      setFormData({
        ...formData,
        [name]: checked
      })
      return
    }
    
    if (name === 'image' && files && files[0]) {
      const file = files[0]
      if (file.type.startsWith('image/')) {
        if (file.size <= 5 * 1024 * 1024) {
          const reader = new FileReader()
          reader.onload = (event) => {
            setFormData({
              ...formData,
              image: file,
              imagePreview: event.target.result
            })
          }
          reader.readAsDataURL(file)
        } else {
          alert('Image size should be less than 5MB')
        }
      } else {
        alert('Please select an image file')
      }
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  const startSpeechToText = (fieldName) => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      
      // Set language based on current app language
      recognition.lang = language === 'en' ? 'en-US' : language === 'sw' ? 'sw-KE' : 'en-US'
      recognition.continuous = false
      recognition.interimResults = false
      
      setListeningField(fieldName)
      
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setFormData({
          ...formData,
          [fieldName]: transcript
        })
        setListeningField(null)
      }
      
      recognition.onerror = () => {
        setListeningField(null)
        alert(t('alertCouldNotHear'))
      }
      
      recognition.onend = () => {
        setListeningField(null)
      }
      
      recognition.start()
    } else {
      alert(t('alertSpeechNotSupported'))
    }
  }

  const stopSpeechToText = () => {
    setListeningField(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    if (!formData.isAnonymous && !formData.name) {
      alert(t('alertEnterNameOrAnonymous'))
      return
    }
    
    const existingReports = JSON.parse(localStorage.getItem('incidents') || '[]')
    
    let imageData = null
    if (formData.imagePreview) {
      imageData = formData.imagePreview
    }
    
    const newReport = {
      id: Date.now(),
      type: formData.type,
      description: formData.description,
      place: formData.place,
      address: formData.address,
      name: formData.isAnonymous ? 'Anonymous' : formData.name,
      priority: formData.priority,
      status: 'pending',
      image: imageData,
      isAnonymous: formData.isAnonymous,
      date: new Date().toISOString(),
      timestamp: new Date().toLocaleString()
    }
    
    existingReports.push(newReport)
    localStorage.setItem('incidents', JSON.stringify(existingReports))
    
    setFormData({
      type: '',
      description: '',
      place: '',
      address: '',
      name: '',
      priority: 'medium',
      image: null,
      imagePreview: null,
      isAnonymous: false
    })
    
    alert(t('alertReportedSuccess'))
    navigate('/reports')
  }

  const issueTypes = {
    en: ['Bad Roads', 'No Water Supply', 'Corruption', 'Flooding', 'Electricity Outage', 'Garbage Collection', 'Healthcare Issues', 'Education Issues', 'Security Issues', 'Other'],
    sw: ['Barabara Mbovu', 'Hakuna Maji', 'Rushwa', 'Mafuriko', 'Umeme Imekatika', 'Ondoa Taka', 'Huduma za Afya', 'Masomo', 'Usalama', 'Nyingine'],
    luo: ['Rap ka bura', 'Oonge pi', 'Maloko', 'Ariambo', 'Too onekni', 'Thuno tigo', 'Bedieno', 'Kwongo', 'Ageni', 'Maka'],
    kam: ['Mbwî Mbotu', 'Tita Nzai', 'Mwangi', 'Aka', 'Kibui', 'Ükna Mbine', 'Tunywa', 'Vũta', 'Voi', 'Asya'],
    gik: ['Mĩhĩrĩga Mūru', 'Ciana ya Mai', 'Ũkang\'a', 'Mai', 'Mũthomo', 'Kũcunga Mbairiria', 'Tūmera', 'Wathakti', 'Waku', 'Angi']
  }

  const currentTypes = issueTypes[language] || issueTypes.en

  return (
    <div className="report-incident-page">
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
      
      <div className="report-container">
        <h1 className="page-title">{t('reportIncident')}</h1>
        
        {/* Progress Indicator */}
        <div className="form-progress">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${formProgress}%` }}
            ></div>
          </div>
          <span className="progress-text">{Math.round(formProgress)}% {t('complete')}</span>
        </div>
        
        <form onSubmit={handleSubmit} className="report-form">
          {/* Anonymous Toggle */}
          <div className="form-group-checkbox">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="isAnonymous"
                checked={formData.isAnonymous}
                onChange={handleChange}
                className="checkbox-input"
              />
              <span className="checkbox-custom">✓</span>
              <span className="checkbox-text">{t('anonymous')} 🔒</span>
            </label>
            <small className="checkbox-tip">{t('anonymousTip')}</small>
          </div>

          <div className="form-group">
            <label htmlFor="type">{t('incidentType')} *</label>
            <div className="custom-dropdown-container">
              <select 
                id="type"
                name="type" 
                value={formData.type}
                onChange={handleChange}
                required
                className={`form-input custom-dropdown ${formErrors.type ? 'error' : ''}`}
                style={{fontSize: '1.2rem', padding: '1rem'}}
              >
                <option value="">{t('selectType')}</option>
                {currentTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              <div className="dropdown-arrow">▼</div>
            </div>
            {formErrors.type && <span className="error-message">{formErrors.type}</span>}
          </div>

          <div className="form-group">
            <div className="label-with-button">
              <label htmlFor="description">{t('description')} *</label>
              <button 
                type="button" 
                onClick={() => startSpeechToText('description')}
                className={`btn-voice-icon ${listeningField === 'description' ? 'listening' : ''}`}
                disabled={listeningField && listeningField !== 'description'}
                title="Voice input"
              >
                {listeningField === 'description' ? '🔴' : '🎙️'}
              </button>
            </div>
            <textarea 
              id="description"
              name="description" 
              value={formData.description}
              onChange={handleChange}
              required
              rows="5"
              className={`form-input ${formErrors.description ? 'error' : ''}`}
              placeholder={t('provideDetails')}
              style={{fontSize: '1.1rem', padding: '1rem'}}
              maxLength="500"
            />
            <div className="character-counter">
              {formData.description.length}/500 {t('characters')}
            </div>
            {formErrors.description && <span className="error-message">{formErrors.description}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="priority">{t('priority')} *</label>
            <div className="priority-buttons-large">
              <button
                type="button"
                className={`priority-btn-large high ${formData.priority === 'high' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, priority: 'high'})}
              >
                <div className="priority-icon">🔴</div>
                <div className="priority-label">{t('high')}</div>
              </button>
              <button
                type="button"
                className={`priority-btn-large medium ${formData.priority === 'medium' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, priority: 'medium'})}
              >
                <div className="priority-icon">🟡</div>
                <div className="priority-label">{t('medium')}</div>
              </button>
              <button
                type="button"
                className={`priority-btn-large low ${formData.priority === 'low' ? 'active' : ''}`}
                onClick={() => setFormData({...formData, priority: 'low'})}
              >
                <div className="priority-icon">🟢</div>
                <div className="priority-label">{t('low')}</div>
              </button>
            </div>
            {formErrors.priority && <span className="error-message">{formErrors.priority}</span>}
          </div>

          {!formData.isAnonymous && (
            <div className="form-group">
              <div className="label-with-button">
                <label htmlFor="name">{t('reporterName')} *</label>
                <button 
                  type="button" 
                  onClick={() => startSpeechToText('name')}
                  className={`btn-voice-icon ${listeningField === 'name' ? 'listening' : ''}`}
                  disabled={listeningField && listeningField !== 'name'}
                  title="Voice input"
                >
                  {listeningField === 'name' ? '🔴' : '🎙️'}
                </button>
              </div>
              <input 
                type="text" 
                id="name"
                name="name" 
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder={t('yourName')}
                style={{fontSize: '1.2rem', padding: '1rem'}}
              />
            </div>
          )}

          <div className="form-group">
            <div className="label-with-button">
              <label htmlFor="place">{t('placeLocation')} *</label>
              <button 
                type="button" 
                onClick={() => startSpeechToText('place')}
                className={`btn-voice-icon ${listeningField === 'place' ? 'listening' : ''}`}
                disabled={listeningField && listeningField !== 'place'}
                title="Voice input"
              >
                {listeningField === 'place' ? '🔴' : '🎙️'}
              </button>
            </div>
            <input 
              type="text" 
              id="place"
              name="place" 
              value={formData.place}
              onChange={handleChange}
              required
              className={`form-input ${formErrors.place ? 'error' : ''}`}
              placeholder={t('placeExample')}
              style={{fontSize: '1.2rem', padding: '1rem'}}
            />
            {formErrors.place && <span className="error-message">{formErrors.place}</span>}
          </div>

          <div className="form-group">
            <div className="label-with-button">
              <label htmlFor="address">{t('fullAddress')}</label>
              <button 
                type="button" 
                onClick={() => startSpeechToText('address')}
                className={`btn-voice-icon ${listeningField === 'address' ? 'listening' : ''}`}
                disabled={listeningField && listeningField !== 'address'}
                title="Voice input"
              >
                {listeningField === 'address' ? '🔴' : '🎙️'}
              </button>
            </div>
            <input 
              type="text" 
              id="address"
              name="address" 
              value={formData.address}
              onChange={handleChange}
              className={`form-input ${formErrors.address ? 'error' : ''}`}
              placeholder={t('addressExample')}
              style={{fontSize: '1.2rem', padding: '1rem'}}
            />
            {formErrors.address && <span className="error-message">{formErrors.address}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="image">{t('uploadImage')} <span className="optional-text">({t('optional')})</span></label>
            <div className="image-upload-box">
              <input 
                type="file" 
                id="image"
                name="image" 
                accept="image/*"
                onChange={handleChange}
                className="file-input-hidden"
              />
              <label htmlFor="image" className="upload-box-label">
                <div className="upload-box-content">
                  <div className="upload-icon">📁</div>
                  <div className="upload-text">
                    <div className="upload-main-text">{t('clickToUploadImage')}</div>
                    <div className="upload-sub-text">{t('orDragAndDrop')}</div>
                  </div>
                </div>
              </label>
              {formData.imagePreview && (
                <div className="image-preview-container">
                  <img src={formData.imagePreview} alt="Preview" className="image-preview" />
                  <button 
                    type="button" 
                    onClick={() => setFormData({...formData, image: null, imagePreview: null})}
                    className="btn-remove-image"
                  >
                    ✕ {t('remove')}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="form-actions-large">
            <button type="submit" className="btn-submit-large">
              <span className="btn-icon">📤</span>
              <span>{t('submitReport')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReportIncident
