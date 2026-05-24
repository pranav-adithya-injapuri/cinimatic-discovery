import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import './index.css'

const HeroCarousel = ({ movies }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const navigate = useNavigate()

  /* =========================================================
     AUTO ROTATE
  ========================================================= */

  useEffect(() => {
    if (movies.length === 0) {
      return undefined
    }

    const intervalId = setInterval(() => {
      setActiveIndex(prevIndex =>
        prevIndex === movies.length - 1
          ? 0
          : prevIndex + 1,
      )
    }, 7000)

    return () => clearInterval(intervalId)
  }, [movies])

  if (movies.length === 0) {
    {/*this is to prevent rendering if no movies are avialiable */ }
    return null
  }

  const activeMovie = movies[activeIndex]

  const {
    id,
    title,
    overview,
    backdropPath,
    rating,
  } = activeMovie

  const onClickExploreMovie = () => {
    navigate(`/movie/${id}`)
  }

  return (
    <section className="hero-carousel glass-card fade-in-up">
      {/* Background */}

      <div
        className="hero-backdrop"
        style={{
          backgroundImage: `url(${backdropPath})`,
        }}
      />

      {/* Overlay */}

      <div className="hero-overlay" />

      {/* Content */}

      <div className="hero-content">
        <span className="hero-tag">
          Trending Worldwide
        </span>

        <h1 className="hero-title">{title}</h1>

        <p className="hero-description">
          {overview}
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="primary-btn"
            onClick={onClickExploreMovie}
          >
            Explore Movie
          </button>

          <div className="hero-rating-pill">
            ⭐ {rating}
          </div>
        </div>
      </div>

      {/* Indicators dots*/}

      <div className="hero-indicators">
        {movies.map(movie => (
          <button
            key={movie.id}
            type="button"
            className={`indicator-dot ${movie.id === activeMovie.id
              ? 'active-indicator'
              : ''
              }`}
            onClick={() =>
              setActiveIndex(
                movies.findIndex(
                  eachMovie =>
                    eachMovie.id === movie.id,
                ),
              )
            }
          />
        ))}
      </div>
    </section>
  )
}

export default HeroCarousel