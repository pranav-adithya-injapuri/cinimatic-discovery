import {useNavigate} from 'react-router-dom'

import {
  FiFilm,
  FiArrowLeft,
} from 'react-icons/fi'

import './index.css'

const NotFound = () => {
  const navigate = useNavigate()

  const onClickBackHome = () => {
    navigate('/')
  }

  return (
    <section className="not-found-page fade-in-up">
      {/* Background Glow */}

      <div className="not-found-glow purple-glow" />

      <div className="not-found-glow blue-glow" />

      {/* Main Content */}

      <div className="not-found-container glass-card">
        {/* Icon */}

        <div className="not-found-icon-wrapper">
          <FiFilm className="not-found-icon" />
        </div>

        {/* 404 */}

        <h1 className="error-code">404</h1>

        {/* Message */}

        <h2 className="not-found-title">
          Oops! Page Not Found
        </h2>

        <p className="not-found-description">
          The cinematic scene you're searching for
          doesn't exist or may have been moved to a
          different reel.
        </p>

        {/* Action */}

        <button
          type="button"
          className="primary-btn back-home-btn"
          onClick={onClickBackHome}
        >
          <FiArrowLeft />

          Back to Home
        </button>
      </div>
    </section>
  )
}

export default NotFound