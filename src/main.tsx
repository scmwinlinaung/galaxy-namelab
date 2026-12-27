
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { I18nProvider } from './i18n/I18nProvider'
import { contentLanguageOf, detectInitialLanguage } from './i18n/languages'
import { loadFirstMessages } from './i18n/messages'
import './styles/index.css'
import { STORAGE_KEYS } from './constants/api'

// Older versions of the site kept the user's password in localStorage.
// Nothing reads it any more, so remove any leftover copy.
try {
  localStorage.removeItem(STORAGE_KEYS.USER_PASSWORD)
} catch {
  // storage unavailable (private mode etc.) — nothing to clean up
}

const initialChoice = detectInitialLanguage()

loadFirstMessages(contentLanguageOf(initialChoice)).then((initialMessages) => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <I18nProvider initialChoice={initialChoice} initialMessages={initialMessages}>
        <App />
      </I18nProvider>
    </React.StrictMode>,
  )
})