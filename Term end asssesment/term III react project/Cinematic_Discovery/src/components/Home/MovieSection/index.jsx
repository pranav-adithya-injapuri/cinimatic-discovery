import MovieCard from '../../Common/MovieCard'

import './index.css'

const MovieSection = ({title, movies}) => {
  return (
    <section className="movie-section fade-in-up">
      <div className="movie-section-header">
        <h2 className="movie-section-title">
          {title}
        </h2>
      </div>

      <div className="movie-row-container">
        {movies.map(movie => (
          <div
            className="movie-row-item"
            key={movie.id}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default MovieSection