import { useRef, useState } from 'react';
import { buildings, reports } from '../data/buildings.js';
import { neighbourhoods, neighbourhoodsById } from '../data/neighbourhoods.js';
import { statuses, statusesById } from '../data/statuses.js';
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
        building.notes,
        neighbourhoodsById[building.neighbourhoodId].name,
        statusesById[building.statusId].label,
      ].some((text) => text.toLowerCase().includes(search)))
  );
}

function RegisterFilters({ filters, onChange, onReset }) {
  // Each field is named after the filter it controls.
  const handleChange = ({ target }) => onChange({ ...filters, [target.name]: target.value });

  return (
    <>
      <label className="register__search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          name="search"
          type="search"
          placeholder="Search by property number, neighbourhood, status or note"
          aria-label="Search the register"
          value={filters.search}
          onChange={handleChange}
        />
      </label>

      <div className="register__filters">
        <select
          name="neighbourhoodId"
          aria-label="Neighbourhood"
          value={filters.neighbourhoodId}
          onChange={handleChange}
        >
          <option value="">All neighbourhoods</option>
          {neighbourhoods.map(({ id, name, buildings: { length } }) => (
            <option key={id} value={id}>
              {name} ({length})
            </option>
          ))}
        </select>

        <select
          name="statusId"
          aria-label="Status"
          value={filters.statusId}
          onChange={handleChange}
        >
          <option value="">All statuses</option>
          {statuses.map(({ id, officialLabel }) => (
            <option key={id} value={id}>
              {officialLabel}
            </option>
          ))}
        </select>

        <select
          name="reportNumber"
          aria-label="Engineering report"
          value={filters.reportNumber}
          onChange={handleChange}
        >
          <option value="">All engineering reports</option>
          {reports.map(({ number, count }) => (
            <option key={number} value={number}>
              Report {number} ({count})
            </option>
          ))}
        </select>

        <select
          name="heritage"
          aria-label="Heritage"
          value={filters.heritage}
          onChange={handleChange}
        >
          <option value="">All buildings</option>
          <option value="yes">Heritage only (P1)</option>
          <option value="no">Non-heritage only</option>
        </select>

        <button className="pill" onClick={onReset}>
          Reset
        </button>
      </div>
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
      <td>{building.isHeritage && <span className="badge">Heritage</span>}</td>
      <td>
        <span className="register__status">
          <BuildingIcon statusId={building.statusId} isHeritage={building.isHeritage} />
          {statusesById[building.statusId].label}
        </span>
      </td>
      <td>{building.notes || 'Blank'}</td>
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
        <h2 className="section-title">The full register</h2>
        <p className="section-intro">All 135 entries. Click a row to open the building's file.</p>

        <RegisterFilters
          filters={filters}
          onChange={changeFilters}
          onReset={() => changeFilters(noFilters)}
        />

        <p className="visually-hidden" aria-live="polite">
          {`${matching.length} of ${buildings.length} buildings`}
        </p>

        <div className="panel">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Property no.</th>
                <th>Neighbourhood</th>
                <th>Heritage</th>
                <th>Status</th>
                <th>Notes</th>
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
                  <td colSpan="5">No building matches. Try fewer filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {matching.length > PREVIEW_ROWS && (
          <button className="pill register__more" onClick={toggleExpanded}>
            {isExpanded ? 'Show fewer' : `Show all ${matching.length}`}
          </button>
        )}
      </div>
    </section>
  );
}
