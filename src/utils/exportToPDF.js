export const exportReportToPDF = (reports) => {
  let html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Citizen Reports</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        h1 { color: #667eea; }
        .report { border: 1px solid #ddd; margin: 20px 0; padding: 15px; border-radius: 10px; }
        .header { display: flex; justify-content: space-between; margin-bottom: 10px; }
        .type { background: #667eea; color: white; padding: 5px 10px; border-radius: 5px; }
        .status { padding: 5px 10px; border-radius: 5px; }
        .pending { background: #fff3cd; color: #856404; }
        .resolved { background: #d4edda; color: #155724; }
        .meta { color: #666; font-size: 0.9em; margin-top: 10px; }
      </style>
    </head>
    <body>
      <h1>Citizen Reports Export</h1>
      <p>Generated on: ${new Date().toLocaleString()}</p>
      <p>Total Reports: ${reports.length}</p>
  `

  reports.forEach(report => {
    html += `
      <div class="report">
        <div class="header">
          <span class="type">${report.type}</span>
          <span class="status ${report.status || 'pending'}">${report.status || 'Pending'}</span>
        </div>
        <p><strong>Location:</strong> ${report.place}</p>
        ${report.address ? `<p><strong>Address:</strong> ${report.address}</p>` : ''}
        <p><strong>Description:</strong> ${report.description}</p>
        <div class="meta">
          <strong>Priority:</strong> ${report.priority || 'Medium'} | 
          <strong>Date:</strong> ${report.timestamp} | 
          <strong>Reporter:</strong> ${report.isAnonymous ? 'Anonymous' : (report.name || 'N/A')}
        </div>
      </div>
    `
  })

  html += `
    </body>
    </html>
  `

  const printWindow = window.open('', '', 'height=600,width=800')
  printWindow.document.write(html)
  printWindow.document.close()
  printWindow.onload = () => {
    printWindow.print()
  }
}

