import { useEffect, useState } from 'react';

import SyncLoader from 'react-spinners/SyncLoader';

import HeroCarousel from './HeroCarousel';
import MovieSection from './MovieSection';

import './index.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
};

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const trendingMoviesUrl = `https://api.themoviedb.org/3/trending/movie/week?api_key=${TMDB_API_KEY}`;

const topRatedMoviesUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${TMDB_API_KEY}`;

const Home = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  const [trendingMovies, setTrendingMovies] = useState([]);

  const [topRatedMovies, setTopRatedMovies] = useState([]);

  /* =========================================================
     FORMAT MOVIE DATA
  ========================================================= */

  const formatMovieData = (movie) => ({
    id: movie.id,

    title: movie.title,

    overview: movie.overview,

    rating: movie.vote_average?.toFixed(1),

    backdropPath: movie.backdrop_path
      ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
      : 'https://via.placeholder.com/1280x720?text=No+Backdrop',

    posterPath: movie.poster_path
      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
      : 'https://via.placeholder.com/500x750?text=No+Image',

    releaseDate: movie.release_date,
    genreIds: movie.genre_ids,
  });

  /* =========================================================
     API FETCH
  ========================================================= */

  const fetchMovies = async (url) => {
    const getProxyUrl = (originalUrl) => {
      return originalUrl.replace(
        'https://api.themoviedb.org/3',
        'https://tmdb-proxy.vercel.app/3'
      );
    };

    const useProxy = sessionStorage.getItem('tmdb_use_proxy') === 'true';
    const finalUrl = useProxy ? getProxyUrl(url) : url;

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 10000);

    try {
      const response = await fetch(finalUrl, {
        method: 'GET',

        headers: {
          Accept: 'application/json',
        },

        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      return data.results || [];
    } catch (error) {
      console.error('TMDB Fetch Error:', error);
      clearTimeout(timeoutId);

      if (!useProxy) {
        console.log('Direct fetch failed. Retrying with proxy fallback...');
        sessionStorage.setItem('tmdb_use_proxy', 'true');
        return fetchMovies(url);
      }

      return [];
    }
  };

  /* =========================================================
     INITIALIZE HOME
  ========================================================= */

  const initializeHome = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    try {
      const trendingData = await fetchMovies(trendingMoviesUrl);

      const topRatedData = await fetchMovies(topRatedMoviesUrl);

      if (trendingData.length === 0 && topRatedData.length === 0) {
        setApiStatus(apiStatusConstants.failure);

        return;
      }

      const formattedTrendingMovies = trendingData.map(formatMovieData);

      const formattedTopRatedMovies = topRatedData.map(formatMovieData);

      setTrendingMovies(formattedTrendingMovies);

      setTopRatedMovies(formattedTopRatedMovies);

      setApiStatus(apiStatusConstants.success);
    } catch (error) {
      console.error(error);

      setApiStatus(apiStatusConstants.failure);
    }
  };

  /* =========================================================
     LIFECYCLE
  ========================================================= */

  useEffect(() => {
    initializeHome();
  }, []);

  /* =========================================================
     VIEWS
  ========================================================= */

  const renderLoadingView = () => (
    <div className="loader-container">
      <SyncLoader color="#8b5cf6" size={14} />
    </div>
  );

  const renderFailureView = () => (
    <div className="failure-view glass-card fade-in-up">
      <h2 className="failure-title">Something Went Wrong</h2>

      <p className="failure-description">
        We couldn't load the cinematic universe. Please try again.
      </p>

      <button type="button" className="primary-btn" onClick={initializeHome}>
        Retry
      </button>
    </div>
  );

  const renderSuccessView = () => (
    <>
      <HeroCarousel movies={trendingMovies.slice(0, 5)} />

      <div className="home-sections-container">
        <MovieSection title="Trending Now" movies={trendingMovies} />

        <MovieSection title="Top Rated Movies" movies={topRatedMovies} />
      </div>
    </>
  );

  const renderHomeView = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView();

      case apiStatusConstants.success:
        return renderSuccessView();

      case apiStatusConstants.failure:
        return renderFailureView();

      default:
        return null;
    }
  };

  return <section className="home-page">{renderHomeView()}</section>;
};

export default Home;
