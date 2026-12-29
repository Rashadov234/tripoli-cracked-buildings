import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { isArabic, lang, languages, t } from './i18n/index.js';
// Global styles come first, so that component styles can override them.
import './styles/global.css';
import App from './App.jsx';

// Any address without a language, such as "/", becomes "/en/".
if (!languages.includes(window.location.pathname.split('/')[1])) {
  window.history.replaceState(null, '', `/${lang}/${window.location.hash}`);
}

document.documentElement.lang = lang;
document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
document.title = t("Tripoli's cracked buildings", 'المباني المتصدّعة في طرابلس');
document
  .querySelector('meta[name="description"]')
  .setAttribute(
    'content',
    t(
      'An interactive map of 135 cracked buildings listed by Tripoli Municipality, Lebanon.',
      'خريطة تفاعلية لـ135 مبنى متصدّعاً أدرجتها بلدية طرابلس، لبنان.',
    ),
  );

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
