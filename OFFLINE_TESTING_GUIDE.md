# 📱 How to Test Offline Mode

## Method 1: Chrome DevTools (Recommended)

### Steps:
1. Open your app in Chrome: `http://localhost:3000`
2. Press **F12** (or right-click → Inspect)
3. Open the **Network** tab
4. Find the **Online** dropdown (usually shows "Online")
5. Click it and select **"Offline"**
6. Try to create a report - it should still work!
7. Refresh the page - data persists because it's stored in localStorage

### What Happens:
- ✅ You can still navigate the app
- ✅ You can create new reports
- ✅ You can view existing reports
- ✅ Data is stored in browser localStorage
- ⚠️ No server requests (app works completely offline)

## Method 2: Disconnect WiFi

### Steps:
1. Turn off WiFi on your computer
2. Disable mobile data
3. Open the app
4. All features work because they're client-side

## Method 3: Service Worker (Advanced)

Our app uses localStorage for offline functionality:
- No internet required after initial load
- All data stored in browser
- Works on any device

## Test Checklist:
- [ ] Create a report offline
- [ ] View all reports offline
- [ ] Filter reports offline
- [ ] Search reports offline
- [ ] Update report status offline
- [ ] Switch languages offline

All these should work because the app is a PWA (Progressive Web App)!

## To Go Back Online:
1. In DevTools, select **"Online"** from dropdown
2. Or reconnect your WiFi

