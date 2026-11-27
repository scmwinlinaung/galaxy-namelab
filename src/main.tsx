
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { I18nProvider } from './i18n/I18nProvider'
import './styles/index.css'
import { STORAGE_KEYS } from './constants/api'

// Older versions of the site kept the user's password in localStorage.
// Nothing reads it any more, so remove any leftover copy.
try {
  localStorage.removeItem(STORAGE_KEYS.USER_PASSWORD)
} catch {
  // storage unavailable (private mode etc.) — nothing to clean up
}

// Handle redirect from 404.html (GitHub Pages SPA routing)
const searchParams = new URLSearchParams(window.location.search);
const redirectPath = searchParams.get('path');

if (redirectPath) {
  // Remove the path query parameter and replace the URL
  window.history.replaceState(null, '', redirectPath);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>,
)