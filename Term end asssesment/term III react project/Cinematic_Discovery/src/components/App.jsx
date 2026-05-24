import {Routes, Route, Outlet} from 'react-router-dom'

import Header from './Header'
import Home from './Home'
import Explore from './Explore'
import MovieDetails from './MovieDetails'
import Watchlist from './Watchlist'
import Login from './Login'
import ProtectedRoute from './Common/ProtectedRoute'
import NotFound from './Common/NotFound'

const AppLayout = () => {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-container fade-in-up">
        <Outlet />
      </main>
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/watchlist" element={<Watchlist />} />
        </Route>
      </Route>

      {/* Standalone Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App