import { isArabic, otherLangHref, t } from '../i18n/index.js';
import './SiteBar.css';

/** Bar pinned to the top of the window: site name, and the switch to the other language. */
export default function SiteBar() {
  return (
    <nav className="site-bar" aria-label={t('Site', 'الموقع')}>
      <div className="container site-bar__inner">
        <span className="site-bar__name">
          {t("Tripoli's cracked buildings", 'المباني المتصدّعة في طرابلس')}
        </span>
        <a
          className="site-bar__language"
          href={isArabic ? '/en/' : '/ar/'}
          lang={isArabic ? 'en' : 'ar'}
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
