import { isArabic, otherLangHref, t } from '../i18n/index.js';
import './SiteBar.css';

/** Thin navy strip across the top of the page, with the switch to the other language at its end. */
export default function SiteBar() {
  return (
    <nav className="site-bar" aria-label={t('Language', 'اللغة')}>
      <div className="container site-bar__inner">
        <a
          className="site-bar__link"
          href={isArabic ? '/en/' : '/ar/'}
          lang={isArabic ? 'en' : 'ar'}
          hrefLang={isArabic ? 'en' : 'ar'}
          // Keeps the reader's place (the part after "#") in the other language.
          onClick={(event) => {
            event.preventDefault();
            window.location.href = otherLangHref();
          }}
        >
          {isArabic ? 'English' : 'العربية'}
        </a>
      </div>
    </nav>
  );
}
