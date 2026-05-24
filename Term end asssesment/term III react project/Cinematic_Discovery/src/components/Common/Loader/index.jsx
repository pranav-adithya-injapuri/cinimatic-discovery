import SyncLoader from 'react-spinners/SyncLoader'

import './index.css'

const Loader = ({
  containerHeight = '100vh',
}) => {
  return (
    <div
      className="loader-wrapper"
      style={{minHeight: containerHeight}}
    >
      {/* Background Overlay */}

      <div className="loader-overlay" />

      {/* Spinner */}

      <div className="loader-content">
        <SyncLoader
          color="#8b5cf6"
          size={14}
          margin={6}
        />

        <p className="loader-text">
          Loading Cinematic Experience...
        </p>
      </div>
    </div>
  )
}

export default Loader