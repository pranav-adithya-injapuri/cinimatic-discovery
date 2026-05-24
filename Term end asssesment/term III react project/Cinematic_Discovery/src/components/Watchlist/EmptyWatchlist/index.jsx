import { Link } from 'react-router-dom'

import {
  FiFilm,
  FiCompass,
} from 'react-icons/fi'

import './index.css'

const EmptyWatchlist = () => {
  return (
    <section className="empty-watchlist-page fade-in-up">
      {/* ICON */}

      <div className="empty-watchlist-illustration">
        <FiFilm className="empty-watchlist-film-icon" />
      </div>

      {/* CONTENT */}

      <h1 className="empty-watchlist-title">
        Your Cinematic Journey Starts Here
      </h1>

      <p className="empty-watchlist-description">
        Build your personal collection of
        unforgettable movies, timeless classics,
        and hidden gems worth watching.
      </p>

      {/* ACTION */}

      <Link
        to="/explore"
        className="empty-watchlist-btn"
      >
        <FiCompass />

        Find Movies
      </Link>
    </section>
  )
}

export default EmptyWatchlist