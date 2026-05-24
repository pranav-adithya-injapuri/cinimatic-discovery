import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

const WatchlistContext = createContext()

const STORAGE_KEY = 'cinematic_discovery_watchlist'

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const storedWatchlist = localStorage.getItem(STORAGE_KEY)

      if (storedWatchlist) {
        const parsedWatchlist = JSON.parse(storedWatchlist)

        if (Array.isArray(parsedWatchlist)) {
          return parsedWatchlist
        }
      }
    } catch (error) {
      console.error('Failed to load watchlist:', error)
    }
    return []
  })

  /* =========================================================
     SYNC WATCHLIST TO LOCAL STORAGE
  ========================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(watchlist),
      )
    } catch (error) {
      console.error('Failed to save watchlist:', error)
    }
  }, [watchlist])

  /* =========================================================
     ADD MOVIE TO WATCHLIST
     - Prevents duplicates
     - Uses immutable state updates
  ========================================================= */

  const addToWatchlist = movie => {
    if (!movie || !movie.id) {
      return
    }

    setWatchlist(prevWatchlist => {
      const alreadyExists = prevWatchlist.some(
        eachMovie => eachMovie.id === movie.id,
      )

      if (alreadyExists) {
        return prevWatchlist
      }

      return [...prevWatchlist, movie]
    })
  }

  /* =========================================================
     REMOVE MOVIE FROM WATCHLIST
  ========================================================= */

  const removeFromWatchlist = movieId => {
    setWatchlist(prevWatchlist =>
      prevWatchlist.filter(
        eachMovie => eachMovie.id !== movieId,
      ),
    )
  }

  /* =========================================================
     HELPER FUNCTION
     CHECK IF MOVIE EXISTS
  ========================================================= */

  const isInWatchlist = movieId => {
    return watchlist.some(
      eachMovie => eachMovie.id === movieId,
    )
  }

  /* =========================================================
     MEMOIZED CONTEXT VALUE
     Prevents unnecessary re-renders
  ========================================================= */

  const contextValue = useMemo(
    () => ({
      watchlist,
      addToWatchlist,
      removeFromWatchlist,
      isInWatchlist,
      watchlistCount: watchlist.length,
    }),
    [watchlist],
  )

  return (
    <WatchlistContext.Provider value={contextValue}>
      {children}
    </WatchlistContext.Provider>
  )
}

/* =========================================================
   CUSTOM HOOK
   Cleaner developer experience
========================================================= */

export const useWatchlist = () => {
  const context = useContext(WatchlistContext)

  if (!context) {
    throw new Error(
      'useWatchlist must be used within a WatchlistProvider',
    )
  }

  return context
}

export default WatchlistContext