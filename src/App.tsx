import { Link, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MoviePage from './pages/MoviePage'

export default function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <Link className="navbar-brand fw-semibold d-flex align-items-center gap-2" to="/">
            <img src="/reeltalk-logo.svg" alt="" height="40" />
            <span className="brand-text">ReelTalk</span>
          </Link>
        </div>
      </nav>

      <main className="container py-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies/:id" element={<MoviePage />} />
          <Route path="*" element={<p>Page not found. <Link to="/">Back to all movies</Link></p>} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">&copy; 2026 - ReelTalk</div>
      </footer>
    </>
  )
}
