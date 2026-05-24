import { useEffect, useState } from 'react';

import { useNavigate, useParams } from 'react-router-dom';
import { useLenis } from 'lenis/react';

import { FiArrowLeft, FiCalendar, FiHeart, FiPlay } from 'react-icons/fi';

import { FaHeart } from 'react-icons/fa';

import Loader from '../Common/Loader';

import { useWatchlist } from '../../context/WatchlistContext';

import './index.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
};

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const MovieDetails = () => {
  const navigate = useNavigate();

  const { id } = useParams();

  const [movieData, setMovieData] = useState(null);

  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const lenis = useLenis();

  /* =========================================================
     BODY SCROLL LOCK FOR MODAL
  ========================================================= */

  useEffect(() => {
    if (isTrailerOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = 'unset';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = 'unset';
    };
  }, [isTrailerOpen, lenis]);

  /* =========================================================
     FETCH MOVIE DETAILS
  ========================================================= */

  useEffect(() => {
    let isMounted = true;

    const fetchMovieDetails = async () => {
      setApiStatus(apiStatusConstants.inProgress);

      const getProxyUrl = (originalUrl) => {
        return originalUrl.replace(
          'https://api.themoviedb.org/3',
          'https://tmdb-proxy.vercel.app/3'
        );
      };

      const makeRequest = async (url, isRetry = false) => {
        const useProxy = sessionStorage.getItem('tmdb_use_proxy') === 'true';
        const finalUrl = useProxy ? getProxyUrl(url) : url;

        try {
          const response = await fetch(finalUrl);
          if (!response.ok) {
            throw new Error('Failed');
          }
          const data = await response.json();
          return data;
        } catch (error) {
          console.error('Fetch error:', error);
          if (!useProxy && !isRetry) {
            console.log('Direct fetch failed. Retrying with proxy fallback...');
            sessionStorage.setItem('tmdb_use_proxy', 'true');
            return makeRequest(url, true);
          }
          throw error;
        }
      };

      try {
        const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${TMDB_API_KEY}&append_to_response=videos`;

        const data = await makeRequest(url);

        const trailerVideo = data.videos?.results?.find(
          (video) => video.site === 'YouTube' && video.type === 'Trailer'
        ) || data.videos?.results?.find(
          (video) => video.site === 'YouTube'
        );
        const trailerKey = trailerVideo ? trailerVideo.key : null;

        const formattedData = {
          id: data.id,
          title: data.title,
          tagline: data.tagline,
          overview: data.overview,
          rating: data.vote_average?.toFixed(1),
          posterPath: `https://image.tmdb.org/t/p/w500${data.poster_path}`,
          backdropPath: `https://image.tmdb.org/t/p/original${data.backdrop_path}`,
          releaseDate: data.release_date,
          genres: data.genres,
          trailerKey: trailerKey,
        };

        if (isMounted) {
          setMovieData(formattedData);

          setApiStatus(apiStatusConstants.success);
        }
      } catch (error) {
        console.error(error);

        if (isMounted) {
          setApiStatus(apiStatusConstants.failure);
        }
      }
    };

    fetchMovieDetails();

    return () => {
      isMounted = false;
    };
  }, [id]);

  /* =========================================================
     WATCHLIST
  ========================================================= */

  const isSaved = movieData && isInWatchlist(movieData.id);

  const onToggleWatchlist = () => {
    if (!movieData) {
      return;
    }

    if (isSaved) {
      removeFromWatchlist(movieData.id);
    } else {
      addToWatchlist(movieData);
    }
  };

  /* =========================================================
     VIEWS
  ========================================================= */

  if (apiStatus === apiStatusConstants.inProgress) {
    return <Loader />;
  }

  if (apiStatus === apiStatusConstants.failure) {
    return (
      <div className="movie-details-failure glass-card fade-in-up">
        <h2>Unable to Load Movie</h2>

        <p>Something went wrong while fetching this cinematic experience.</p>

        <button
          type="button"
          className="primary-btn"
          onClick={() => navigate('/')}
        >
          Back Home
        </button>
      </div>
    );
  }

  if (!movieData) {
    return null;
  }

  const {
    title,
    tagline,
    overview,
    posterPath,
    backdropPath,
    releaseDate,
    genres,
    trailerKey,
  } = movieData;

  return (
    <section className="movie-details-page fade-in-up">
      {/* BACKDROP */}

      <div
        className="movie-backdrop"
        style={{
          backgroundImage: `
            linear-gradient(
              to bottom,
              rgba(5, 8, 20, 0.35),
              rgba(5, 8, 20, 0.95)
            ),
            url(${backdropPath})
          `,
        }}
      />

      {/* CONTENT */}

      <div className="movie-details-content">
        {/* BACK BUTTON */}

        <button type="button" className="back-btn" onClick={() => navigate(-1)}>
          <FiArrowLeft />
          Back
        </button>

        {/* CARD */}

        <div className="movie-details-card glass-card">
          {/* POSTER */}

          <div className="details-poster-wrapper">
            <img src={posterPath} alt={title} className="details-poster" />
          </div>

          {/* INFO */}

          <div className="movie-info-section">
            <h1 className="movie-title">{title}</h1>

            {tagline && <p className="movie-tagline">"{tagline}"</p>}

            {/* META */}

            <div className="movie-meta-row">
              <div className="movie-meta-item">
                <FiCalendar />

                <span>{releaseDate}</span>
              </div>
            </div>

            {/* GENRES */}

            <div className="genres-container">
              {genres.map((genre) => (
                <span className="genre-tag" key={genre.id}>
                  {genre.name}
                </span>
              ))}
            </div>

            {/* OVERVIEW */}

            <div className="overview-section">
              <h3>Overview</h3>

              <p>{overview}</p>
            </div>

            {/* ACTIONS */}

            <div className="movie-actions-row">
              <button
                type="button"
                className={`watchlist-action-btn ${isSaved ? 'remove-watchlist-btn' : 'add-watchlist-btn'
                  }`}
                onClick={onToggleWatchlist}
              >
                {isSaved ? <FaHeart /> : <FiHeart />}

                {isSaved ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </button>

              {trailerKey && (
                <button
                  type="button"
                  className="trailer-action-btn"
                  onClick={() => setIsTrailerOpen(true)}
                >
                  <FiPlay />
                  Watch Trailer
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* TRAILER MODAL */}
      {isTrailerOpen && trailerKey && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(5, 8, 22, 0.85)', backdropFilter: 'blur(8px)', zIndex: 1050 }} role="dialog">
          <div className="modal-dialog modal-xl" style={{ maxWidth: '92%', width: '92%', marginTop: '40px' }}>
            <div className="modal-content bg-dark text-light border-secondary" style={{ borderRadius: '24px', overflow: 'hidden' }}>
              <div className="modal-header border-secondary px-4 py-3">
                <h5 className="modal-title font-weight-bold" style={{ fontSize: '1.25rem' }}>{title} - Official Trailer</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setIsTrailerOpen(false)}
                  aria-label="Close"
                  style={{ opacity: 0.8 }}
                ></button>
              </div>
              <div className="modal-body p-0">
                <div className="ratio ratio-16x9">
                  <iframe
                    src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                    title={`${title} Trailer`}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    style={{ border: 'none' }}
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MovieDetails;
