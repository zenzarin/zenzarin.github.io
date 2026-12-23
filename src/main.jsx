import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ThemeModeProvider } from './ThemeModeProvider.jsx';
import { I18nProvider } from './i18n/I18nProvider.jsx';
// Self-hosted fonts (no Google Fonts request, works offline and is GDPR-friendly).
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource/zen-maru-gothic/latin-400.css';
import '@fontsource/zen-maru-gothic/latin-500.css';
import '@fontsource/zen-maru-gothic/latin-700.css';
import '@fontsource/caveat/latin-500.css';
import '@fontsource/caveat/latin-600.css';
import '@fontsource/caveat/latin-700.css';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <I18nProvider>
      <ThemeModeProvider>
        <App />
      </ThemeModeProvider>
    </I18nProvider>
  </React.StrictMode>,
);
