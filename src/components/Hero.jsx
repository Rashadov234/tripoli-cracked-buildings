import { prefersReducedMotion } from '../lib/motion.js';
import { REGISTER_HASH } from '../lib/route.js';
import './Hero.css';

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <div>
          <h1>Tripoli listed 135 cracked buildings. For 40 of them, the notes are blank</h1>
        </div>

        <div className="hero__cards">
          <a
            className="hero-card hero-card--register"
            style={{ '--card-color': '#1e3a5f' }}
            href={REGISTER_HASH}
            onClick={(event) => {
              // The address does not change on a second click, so scroll by hand.
              if (window.location.hash !== REGISTER_HASH) return;
              event.preventDefault();
              document.getElementById('register').scrollIntoView({
                behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              });
            }}
          >
            <b className="hero-card__title">The full register</b>
            <span className="hero-card__text">135 entries · search, filter and read every note</span>
            <span className="hero-card__action">Go to register</span>
          </a>
        </div>
      </div>
    </header>
  );
}
