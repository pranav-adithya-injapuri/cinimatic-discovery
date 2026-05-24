import {FiSearch} from 'react-icons/fi'

import './index.css'

const SearchHeader = props => {
  const {
    searchQuery,
    selectedGenre,
    genresList,
    onChangeSearchInput,
    onSubmitSearch,
    onSelectGenre,
  } = props

  return (
    <section className="search-header fade-in-up">
      {/* Search Form */}

      <form
        className="search-form glass-card"
        onSubmit={onSubmitSearch}
      >
        <div className="search-input-wrapper">
          <FiSearch className="search-icon" />

          <input
            type="search"
            className="search-input"
            placeholder="Search movies, genres, actors..."
            value={searchQuery}
            onChange={onChangeSearchInput}
          />
        </div>

        <button
          type="submit"
          className="primary-btn search-btn"
        >
          Search
        </button>
      </form>

      {/* Genre Filters */}

      <div className="genre-filter-container">
        <button
          type="button"
          className={`genre-btn ${
            selectedGenre === 'All'
              ? 'active-genre-btn'
              : ''
          }`}
          onClick={() => onSelectGenre('All')}
        >
          All
        </button>

        {genresList.map(genre => (
          <button
            key={genre.id}
            type="button"
            className={`genre-btn ${
              selectedGenre === genre.name
                ? 'active-genre-btn'
                : ''
            }`}
            onClick={() =>
              onSelectGenre(genre.name)
            }
          >
            {genre.name}
          </button>
        ))}
      </div>
    </section>
  )
}

export default SearchHeader