export const shareReport = async (report) => {
  const shareData = {
    title: `Report: ${report.type}`,
    text: `${report.type} - ${report.place}\n${report.description}`,
    url: window.location.href
  }

  try {
    if (navigator.share) {
      await navigator.share(shareData)
      return true
    } else {
      // Fallback: Copy to clipboard
      const text = `${report.type}\nLocation: ${report.place}\n${report.description}`
      await navigator.clipboard.writeText(text)
      alert('Report copied to clipboard!')
      return true
    }
  } catch (error) {
    console.error('Error sharing:', error)
    return false
  }
}

export const copyReportLink = (report) => {
  const text = `Report: ${report.type}\nLocation: ${report.place}\nStatus: ${report.status}\n${report.description}`
  navigator.clipboard.writeText(text).then(() => {
    alert('Report details copied to clipboard!')
  })
}

