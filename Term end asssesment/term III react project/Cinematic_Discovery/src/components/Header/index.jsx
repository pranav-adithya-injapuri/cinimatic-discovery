import {NavLink, useNavigate} from 'react-router-dom'
import {FiFilm, FiCompass, FiBookmark, FiLogOut} from 'react-icons/fi'
import Cookies from 'js-cookie'

import {useWatchlist} from '../../context/WatchlistContext'

import './index.css'

const Header = () => {
  const navigate = useNavigate()
  const {watchlistCount} = useWatchlist()

  const onClickLogo = () => {
    navigate('/')
  }

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', {replace: true})
  }

  const getNavClass = ({isActive}) =>
    isActive ? 'nav-link active-link' : 'nav-link'

  return (
    <header className="header glass-navbar">
      <div className="header-content">
        {/* Logo */}

        <button type="button" className="logo-container" onClick={onClickLogo}>
          <div className="logo-icon-wrapper">
            <FiFilm className="logo-icon" />
          </div>

          <div className="logo-text-container">
            <h1 className="logo-title">Cinematic</h1>
            <span className="logo-subtitle">Discovery</span>
          </div>
        </button>

        {/* Navigation */}

        <nav className="nav-menu">
          <NavLink to="/" className={getNavClass}>
            <FiFilm className="nav-icon" />
            <span>Home</span>
          </NavLink>

          <NavLink to="/explore" className={getNavClass}>
            <FiCompass className="nav-icon" />
            <span>Explore</span>
          </NavLink>

          <NavLink to="/watchlist" className={getNavClass}>
            <div className="watchlist-link-wrapper">
              <FiBookmark className="nav-icon" />
              <span>Watchlist</span>
              {watchlistCount > 0 && (
                <span className="watchlist-badge">{watchlistCount}</span>
              )}
            </div>
          </NavLink>

          <button type="button" className="nav-logout-btn" onClick={onClickLogout}>
            <FiLogOut className="nav-icon" />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
