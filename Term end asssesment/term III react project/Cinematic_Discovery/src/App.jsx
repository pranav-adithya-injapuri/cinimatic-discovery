import {Routes, Route, Outlet} from 'react-router-dom'
import { ReactLenis } from 'lenis/react'

import Header from './components/Header'

import Home from './components/Home'
import Explore from './components/Explore'
import MovieDetails from './components/MovieDetails'
import Watchlist from './components/Watchlist'
import Login from './components/Login'
import ProtectedRoute from './components/Common/ProtectedRoute'
import NotFound from './components/Common/NotFound'
import ScrollToTop from './components/Common/ScrollToTop'

const AppLayout = () => {
  return (
    <div className="app-shell">
      <Header />

      <main className="page-container fade-in-up">
        <Outlet />
      </main>

      <ScrollToTop />
    </div>
  )
}

const App = () => {
  return (
    <ReactLenis root>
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
    </ReactLenis>
  )
}

export default App