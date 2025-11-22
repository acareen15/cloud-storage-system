import React from 'react'
import './ShareButton.css'

function ShareButton({ report }) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Report: ${report.type}`,
          text: `Issue: ${report.description}\nLocation: ${report.place}`,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    }
  }

  const handleCopy = () => {
    const reportText = `Report: ${report.type}\n${report.description}\nLocation: ${report.place}`
    navigator.clipboard.writeText(reportText).then(() => {
      alert('Report details copied to clipboard!')
    })
  }

  return (
    <div className="share-buttons">
      {navigator.share && (
        <button onClick={handleShare} className="btn-share" title="Share Report">
          📤 Share
        </button>
      )}
      <button onClick={handleCopy} className="btn-copy" title="Copy Report Details">
        📋 Copy
      </button>
    </div>
  )
}

export default ShareButton

