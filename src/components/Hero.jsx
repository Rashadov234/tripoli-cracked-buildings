import { REGISTER_HASH } from '../lib/route.js';
import './Hero.css';

export default function Hero({ hidden }) {
  return (
    <header className="hero" hidden={hidden}>
      <div className="container hero__inner">
        <div>
          <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>
          <p>
            Every drawing is one entry in the municipality's letter. Pick a topic to light it up on
            the map, click a neighbourhood to walk in, then click a building to open its file.
          </p>
        </div>

        <div className="hero__cards">
          <a
            className="hero-card hero-card--register"
            style={{ '--card-color': '#1e3a5f' }}
            href={REGISTER_HASH}
          >
            <b className="hero-card__title">The full register</b>
            <span className="hero-card__text">135 entries · search, filter and read every note</span>
            <span className="hero-card__action">Open page</span>
          </a>
        </div>
      </div>
    </header>
  );
}
