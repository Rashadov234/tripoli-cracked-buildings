import { useRef, useState } from 'react';
import { buildings, reports } from '../data/buildings.js';
import { neighbourhoods, neighbourhoodsById } from '../data/neighbourhoods.js';
import { statuses, statusesById } from '../data/statuses.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';
import { t } from '../i18n/index.js';
import { BuildingIcon } from './BuildingIcon.jsx';
import './Register.css';

/** Rows shown before "Show all" is clicked. */
const PREVIEW_ROWS = 12;

/** An empty value means the filter is off. */
const noFilters = { neighbourhoodId: '', statusId: '', reportNumber: '', heritage: '', search: '' };

function matchesFilters(building, filters) {
  const search = filters.search.trim().toLowerCase();
  return (
    (!filters.neighbourhoodId || building.neighbourhoodId === filters.neighbourhoodId) &&
    (!filters.statusId || building.statusId === filters.statusId) &&
    (!filters.reportNumber || building.reportNumber === Number(filters.reportNumber)) &&
    (!filters.heritage || building.isHeritage === (filters.heritage === 'yes')) &&
    (!search ||
      [
        building.propertyNumber,
        building.shownNotes,
        neighbourhoodsById[building.neighbourhoodId].name,
        statusesById[building.statusId].label,
      ].some((text) => text.toLowerCase().includes(search)))
  );
}

function RegisterFilters({ filters, onChange, onReset }) {
  // The full hint does not fit in the search box on a phone.
  const isPhone = useMediaQuery('(max-width: 520px)');

  // Each field is named after the filter it controls.
  const handleChange = ({ target }) => onChange({ ...filters, [target.name]: target.value });

  return (
    <>
      <div className="register__filters">
        <select
          name="neighbourhoodId"
          aria-label={t('Neighbourhood', 'الحي')}
          value={filters.neighbourhoodId}
          onChange={handleChange}
        >
          <option value="">{t('All neighbourhoods', 'كل الأحياء')}</option>
          {neighbourhoods.map(({ id, name, buildings: { length } }) => (
            <option key={id} value={id}>
              {name} ({length})
            </option>
          ))}
        </select>

        <select
          name="statusId"
          aria-label={t('Status', 'الحالة')}
          value={filters.statusId}
          onChange={handleChange}
        >
          <option value="">{t('All statuses', 'كل الحالات')}</option>
          {statuses.map(({ id, officialLabel }) => (
            <option key={id} value={id}>
              {officialLabel}
            </option>
          ))}
        </select>

        <select
          name="reportNumber"
          aria-label={t('Engineering report', 'التقرير الهندسي')}
          value={filters.reportNumber}
          onChange={handleChange}
        >
          <option value="">{t('All engineering reports', 'كل التقارير الهندسية')}</option>
          {reports.map(({ number, count }) => (
            <option key={number} value={number}>
              {t('Report', 'التقرير')} {number} ({count})
            </option>
          ))}
        </select>

        <select
          name="heritage"
          aria-label={t('Heritage', 'تراثي')}
          value={filters.heritage}
          onChange={handleChange}
        >
          <option value="">{t('All buildings', 'كل المباني')}</option>
          <option value="yes">{t('Heritage only (P1)', 'التراثية فقط (P1)')}</option>
          <option value="no">{t('Non-heritage only', 'غير التراثية فقط')}</option>
        </select>

        <button className="pill" onClick={onReset}>
          {t('Reset', 'إعادة ضبط')}
        </button>
      </div>

      <label className="register__search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          name="search"
          type="search"
          placeholder={
            isPhone
              ? t('Search number, area, status, note', 'ابحث بالرقم أو الحي أو الحالة')
              : t(
                  'Search by property number, neighbourhood, status or note',
                  'ابحث برقم العقار أو الحي أو الحالة أو الملاحظات',
                )
          }
          aria-label={t('Search the register', 'البحث في السجل')}
          value={filters.search}
          onChange={handleChange}
        />
      </label>
    </>
  );
}

/** The whole row is clickable. The button inside makes it reachable by keyboard. */
function RegisterRow({ building, onOpen }) {
  const handleClick = (event) => {
    onOpen(building, event.currentTarget.querySelector('svg').getBoundingClientRect());
  };

  return (
    <tr onClick={handleClick}>
      <td>{building.item}</td>
      <td>
        <button>
          <bdi>{building.propertyNumber}</bdi>
        </button>
      </td>
      <td>{neighbourhoodsById[building.neighbourhoodId].name}</td>
      <td>{building.isHeritage && <span className="badge">{t('Heritage', 'تراثي')}</span>}</td>
      <td>
        <span className="register__status">
          <BuildingIcon statusId={building.statusId} isHeritage={building.isHeritage} />
          {statusesById[building.statusId].label}
        </span>
      </td>
      <td>{building.shownNotes || t('Blank', 'فارغة')}</td>
    </tr>
  );
}

export default function Register({ onOpenBuilding }) {
  const sectionRef = useRef(null);
  const [filters, setFilters] = useState(noFilters);
  const [isExpanded, setIsExpanded] = useState(false);

  const matching = buildings.filter((building) => matchesFilters(building, filters));
  const visible = isExpanded ? matching : matching.slice(0, PREVIEW_ROWS);

  const changeFilters = (nextFilters) => {
    setFilters(nextFilters);
    setIsExpanded(false);
  };

  const toggleExpanded = () => {
    if (isExpanded) sectionRef.current.scrollIntoView();
    setIsExpanded(!isExpanded);
  };

  return (
    <section id="register" className="register" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">{t('The full register', 'السجل الكامل')}</h2>
        <p className="section-intro">
          {t(
            "All 135 entries. Click a row to open the building's file.",
            'كل البنود الـ135. اضغط على أي صف لفتح ملف المبنى.',
          )}
        </p>

        <RegisterFilters
          filters={filters}
          onChange={changeFilters}
          onReset={() => changeFilters(noFilters)}
        />

        <p className="visually-hidden" aria-live="polite">
          {t(
            `${matching.length} of ${buildings.length} buildings`,
            `${matching.length} من أصل ${buildings.length} مبنى`,
          )}
        </p>

        <div className="panel">
          <table>
            <thead>
              <tr>
                <th>{t('Item', 'البند')}</th>
                <th>{t('Property no.', 'رقم العقار')}</th>
                <th>{t('Neighbourhood', 'الحي')}</th>
                <th>{t('Heritage', 'تراثي')}</th>
                <th>{t('Status', 'الحالة')}</th>
                <th>{t('Notes', 'الملاحظات')}</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((building) => (
                <RegisterRow
                  key={building.item}
                  building={building}
                  onOpen={(opened, originRect) => onOpenBuilding(opened, matching, originRect)}
                />
              ))}
              {matching.length === 0 && (
                <tr>
                  <td />
                  <td colSpan="5">
                    {t(
                      'No building matches. Try fewer filters.',
                      'لا يوجد مبنى مطابق. جرّب عدداً أقل من الفلاتر.',
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {matching.length > PREVIEW_ROWS && (
          <button className="pill register__more" onClick={toggleExpanded}>
            {isExpanded
              ? t('Show fewer', 'عرض أقل')
              : t(`Show all ${matching.length}`, `عرض الكل (${matching.length})`)}
          </button>
        )}
      </div>
    </section>
  );
}
