import MovieCard from '../../Common/MovieCard'

import './index.css'

const MovieGrid = ({ movies }) => {
  const renderEmptyView = () => (
    <div className="empty-view glass-card fade-in-up">
      <img
        src="https://illustrations.popsy.co/gray/searching.svg"
        alt="no movies"
        className="empty-view-image"
      />

      <h2 className="empty-view-title">
        No Movies Found
      </h2>

      <p className="empty-view-description">
        Try searching with a different title or
        explore another genre.
      </p>
    </div>
  )

  if (movies.length === 0) {
    return renderEmptyView()
  }

  return (
    <div className="movies-grid fade-in-up">
      {movies.map(movie => (
        <div
          className="movie-grid-item"
          key={movie.id}
        >
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  )
}

export default MovieGrid