import { MAP_HASH } from '../lib/route.js';
import './Breadcrumb.css';

export default function Breadcrumb({ hidden, currentPage }) {
  return (
    <nav className="container breadcrumb" aria-label="Breadcrumb" hidden={hidden}>
      <a className="back-link" href={MAP_HASH}>
        ← Back
      </a>
      <p>
        <a href={MAP_HASH}>Tripoli's cracked buildings</a>
        <span className="breadcrumb__separator">›</span>
        <span aria-current="page">{currentPage}</span>
      </p>
    </nav>
  );
}
