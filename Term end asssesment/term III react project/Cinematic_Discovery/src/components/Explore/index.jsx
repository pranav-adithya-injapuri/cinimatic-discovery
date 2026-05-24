import { useEffect, useState } from 'react'

import SyncLoader from 'react-spinners/SyncLoader'

import SearchHeader from './SearchHeader'
import MovieGrid from './MovieGrid'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY

const genresList = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 878, name: 'Sci-Fi' },
  { id: 18, name: 'Drama' },
  { id: 16, name: 'Animation' },
]

const Explore = () => {
  const [searchQuery, setSearchQuery] =
    useState('')

  const [selectedGenre, setSelectedGenre] =
    useState('All')

  const [apiStatus, setApiStatus] = useState(
    apiStatusConstants.initial,
  )

  const [searchResults, setSearchResults] =
    useState([])

  /* =========================================================
     FORMAT MOVIE DATA
  ========================================================= */

  const formatMovieData = movie => ({
    id: movie.id,
    title: movie.title,
    overview: movie.overview,
    rating: movie.vote_average?.toFixed(1),
    posterPath: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
    backdropPath: `https://image.tmdb.org/t/p/original${movie.backdrop_path}`,
    releaseDate: movie.release_date,
    genreIds: movie.genre_ids,
  })

  /* =========================================================
     API FETCH
  ========================================================= */

  const fetchMovies = async () => {
    setApiStatus(apiStatusConstants.inProgress)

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
          throw new Error('Failed to fetch');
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
      let apiUrl = ''

      const selectedGenreObject =
        genresList.find(
          eachGenre =>
            eachGenre.name === selectedGenre,
        )

      const genreId =
        selectedGenreObject?.id || ''

      if (searchQuery.trim() !== '') {
        apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${searchQuery}`
      } else {
        apiUrl = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}&sort_by=popularity.desc`
      }

      if (
        selectedGenre !== 'All' &&
        genreId !== ''
      ) {
        apiUrl = `${apiUrl}&with_genres=${genreId}`
      }

      const data = await makeRequest(apiUrl)

      const formattedMovies = data.results.map(
        formatMovieData,
      )

      setSearchResults(formattedMovies)

      setApiStatus(apiStatusConstants.success)
    } catch (error) {
      console.error(error)
      setApiStatus(apiStatusConstants.failure)
    }
  }

  /* =========================================================
     INITIAL LOAD
  ========================================================= */

  useEffect(() => {
    fetchMovies()
  }, [])

  /* =========================================================
     EVENTS
  ========================================================= */

  const onChangeSearchInput = event => {
    setSearchQuery(event.target.value)
  }

  const onSubmitSearch = event => {
    event.preventDefault()

    fetchMovies()
  }

  const onSelectGenre = genreName => {
    setSelectedGenre(genreName)
  }

  useEffect(() => {
    fetchMovies()
  }, [selectedGenre])

  /* =========================================================
     VIEWS
  ========================================================= */

  const renderLoader = () => (
    <div className="explore-loader-container">
      <SyncLoader
        color="#8b5cf6"
        size={14}
      />
    </div>
  )

  const renderFailureView = () => (
    <div className="explore-failure-view glass-card fade-in-up">
      <h2>Unable to Fetch Movies</h2>

      <p>
        Something went wrong while loading the
        discovery engine.
      </p>

      <button
        type="button"
        className="primary-btn"
        onClick={fetchMovies}
      >
        Retry
      </button>
    </div>
  )

  const renderSuccessView = () => (
    <MovieGrid movies={searchResults} />
  )

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoader()

      case apiStatusConstants.success:
        return renderSuccessView()

      case apiStatusConstants.failure:
        return renderFailureView()

      default:
        return null
    }
  }

  return (
    <section className="explore-page">
      <SearchHeader
        searchQuery={searchQuery}
        selectedGenre={selectedGenre}
        genresList={genresList}
        onChangeSearchInput={
          onChangeSearchInput
        }
        onSubmitSearch={onSubmitSearch}
        onSelectGenre={onSelectGenre}
      />

      <div className="explore-content">
        {renderContent()}
      </div>
    </section>
  )
}

export default Explore