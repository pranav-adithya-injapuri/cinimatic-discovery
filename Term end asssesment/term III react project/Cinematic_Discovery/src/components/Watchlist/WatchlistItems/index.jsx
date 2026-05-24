import MovieCard from '../../Common/MovieCard'

import './index.css'

const WatchlistItems = ({watchlist}) => {
  return (
    <section className="watchlist-items-section fade-in-up">
      {/* HEADER */}

      <div className="watchlist-items-header">
        <h1 className="watchlist-items-title">
          My Watchlist
        </h1>

        <p className="watchlist-items-subtitle">
          Your curated cinematic collection.
        </p>
      </div>

      {/* GRID */}

      <div className="watchlist-items-grid">
        {watchlist.map(movie => (
          <div
            className="watchlist-grid-item"
            key={movie.id}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default WatchlistItems