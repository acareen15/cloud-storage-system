# Incident Reporting App

A modern web application for reporting and tracking incidents with location information.

## Features

- 🏠 **Homepage**: Beautiful landing page with navigation to all features
- 📝 **Report Incidents**: Create detailed incident reports with:
  - Incident type selection
  - Description
  - Location name (place)
  - Full address
  - Reporter name
- 📋 **View Reports**: View all reported incidents with:
  - Location display (place name)
  - Incident details
  - Filtering by incident type
  - Date and time information

## Pages (3 total)

1. **Homepage** (`/`) - Main landing page with navigation cards
2. **Report Incident** (`/report`) - Form to submit new incidents
3. **View Reports** (`/reports`) - Display all incidents with location information

## Getting Started

### Installation

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Technology Stack

- React 18
- React Router DOM
- Vite
- CSS3 with modern styling

## Data Storage

Incidents are stored in browser localStorage, so they persist across page refreshes.

