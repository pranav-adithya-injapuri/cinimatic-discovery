// src/components/Watchlist/index.jsx
import MovieCard from '../Common/MovieCard'
import EmptyWatchlist from './EmptyWatchlist'
import {useWatchlist} from '../../context/WatchlistContext'
import './index.css'
const Watchlist = () => {
  const {watchlist} = useWatchlist()

  /* =========================================================
     WATCHLIST VIEW
  ========================================================= */

  const renderWatchlistView = () => (
    <>
      <div className="watchlist-header fade-in-up">
        <h1>My Watchlist</h1>

        <p>
          Your personal cinematic universe.
        </p>
      </div>

      <div className="watchlist-grid fade-in-up">
        {watchlist.map(movie => (
          <div
            className="watchlist-grid-item"
            key={movie.id}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </>
  )

  return (
    <section className="watchlist-page">
      {watchlist.length === 0
        ? <EmptyWatchlist />
        : renderWatchlistView()}
    </section>
  )
}

export default Watchlist