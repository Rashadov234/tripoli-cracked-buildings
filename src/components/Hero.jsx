import { buildings, countBuildings } from '../data/buildings.js';
import { neighbourhoods } from '../data/neighbourhoods.js';
import { allDemolitionTopic, heritageTopic, topicsById } from '../data/topics.js';
import { isArabic, otherLangHref, t } from '../i18n/index.js';
import './Hero.css';

/** Key figures beside the title, counted from the data. `color` tints the strip along the top. */
const keyFigures = [
  {
    value: buildings.length,
    label: t('Total documented buildings', 'إجمالي المباني الموثّقة'),
    color: '#0c9fc1',
  },
  { value: neighbourhoods.length, label: t('Neighbourhoods', 'الأحياء'), color: '#1e3a5f' },
  {
    value: countBuildings(heritageTopic.matches),
    label: t('Buildings in heritage zones', 'مبانٍ في مناطق تراثية'),
    color: '#e0a030',
  },
  {
    value: countBuildings(allDemolitionTopic.matches),
    label: t('Ordered or already demolished', 'مقرَّر هدمها أو هُدمت'),
    color: '#c25b5b',
  },
  {
    value: countBuildings(topicsById.restoration.matches),
    label: t('Under reinforcement or restoration', 'قيد التدعيم أو الترميم'),
    color: '#57b384',
  },
  {
    value: countBuildings(topicsById.evacuation.matches),
    label: t('Evacuation only, no further decision', 'إخلاء فقط، من دون قرار آخر'),
    color: '#9a89cf',
  },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <div>
          <a
            className="hero__language"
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
          <h1>
            {t(
              'Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank',
              'أدرجت بلدية طرابلس 135 مبنى متصدّعاً، و40 منها خانة ملاحظاتها فارغة',
            )}
          </h1>
        </div>

        <dl className="hero__cards">
          {keyFigures.map(({ value, label, color }) => (
            <div key={label} className="hero-card" style={{ '--card-color': color }}>
              <dt className="hero-card__label">{label}</dt>
              <dd className="hero-card__value">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
