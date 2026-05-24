import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { FiHeart, FiBookmark, FiStar, FiPlay } from 'react-icons/fi';
import { FaHeart, FaBookmark } from 'react-icons/fa';
import { useWatchlist } from '../../../context/WatchlistContext';
import './index.css';

const GENRE_MAP = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western'
};

const MovieCard = ({ movie }) => {
  const { id, title, poster, posterPath, voteAverage, rating, releaseDate, genreIds, genres } = movie;
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const isSaved = isInWatchlist(id);
  const navigate = useNavigate();

  const imageUrl = poster || posterPath || 'https://via.placeholder.com/500x750?text=No+Image';
  const movieRating = voteAverage || rating || 'N/A';
  const movieYear = releaseDate ? releaseDate.split('-')[0] : 'N/A';

  const movieGenres = genres
    ? genres.map(g => g.name)
    : genreIds
      ? genreIds.map(gid => GENRE_MAP[gid]).filter(Boolean)
      : [];
  const displayGenres = movieGenres.slice(0, 2);

  const onClickWatchlist = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (isSaved) {
      removeFromWatchlist(id);
    } else {
      addToWatchlist(movie);
    }
  };

  const onClickFavorite = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  const handlePlayClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    navigate(`/movie/${id}`);
  };

  return (
    <Link to={`/movie/${id}`} className="movie-card-link fade-in-up">
      <article className="movie-card hover-card">
        <div className="movie-poster-wrapper">
          {(!isImageLoaded && !hasImageError) && (
            <div className="skeleton-loader" />
          )}

          <img
            src={imageUrl}
            alt={title}
            className={`movie-poster ${isImageLoaded ? 'loaded' : ''}`}
            loading="lazy"
            onLoad={() => setIsImageLoaded(true)}
            onError={() => setHasImageError(true)}
          />

          {/* Layered Gradient Overlays */}
          <div className="movie-overlay-gradient-ambient" />
          <div className="movie-overlay-gradient-bottom" />
          <div className="movie-overlay-spotlight" />

          {/* Floating IMDB-style Rating Badge */}
          <div className="floating-rating-badge">
            <FiStar className="rating-star-icon" />
            <span>{movieRating}</span>
          </div>

          {/* Watchlist Corner Button */}
          <button
            type="button"
            className={`watchlist-corner-btn ${isSaved ? 'active' : ''}`}
            onClick={onClickWatchlist}
            title={isSaved ? "Remove from Watchlist" : "Add to Watchlist"}
          >
            {isSaved ? <FaBookmark className="icon-filled" /> : <FiBookmark className="icon-outline" />}
          </button>

          {/* Info Panel */}
          <div className="movie-card-info-panel">
            {/* Metadata (Year + Genres) */}
            <div className="movie-metadata">
              <span className="movie-year">{movieYear}</span>
              {displayGenres.length > 0 && (
                <span className="metadata-separator">•</span>
              )}
              <div className="movie-genres-row">
                {displayGenres.map((genreName, idx) => (
                  <span key={idx} className="movie-genre-pill">{genreName}</span>
                ))}
              </div>
            </div>

            {/* Title */}
            <h3 className="movie-title-header">{title}</h3>

            {/* Hover Reveal Controls */}
            <div className="hover-reveal-controls">
              <button
                type="button"
                className="play-cta-btn"
                onClick={handlePlayClick}
              >
                <FiPlay className="play-btn-icon" />
                <span>Details</span>
              </button>

              <div className="secondary-controls">
                <button
                  type="button"
                  className={`control-circle-btn ${isFavorite ? 'favorite-active' : ''}`}
                  onClick={onClickFavorite}
                  title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
                >
                  {isFavorite ? <FaHeart className="fav-icon-filled" /> : <FiHeart className="fav-icon-outline" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default MovieCard;
