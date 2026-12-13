import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getMovies } from '../api/movies'
import Poster from '../components/Poster'
import Score from '../components/Score'
import { ErrorMessage, GridSkeleton } from '../components/Status'
import type { MovieSummary } from '../types'
import { useFetch } from '../useFetch'

type Sort = 'title' | 'score'

const byScore = (a: MovieSummary, b: MovieSummary) => (b.averageScore ?? -1) - (a.averageScore ?? -1)

export default function HomePage() {
  const { data: movies, error, loading } = useFetch('movies', getMovies)
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<Sort>('title')

  // The banner features the highest scoring movie.
  const featured = movies ? [...movies].sort(byScore).find((m) => m.averageScore !== null) : undefined

  const shown = (movies ?? []).filter((m) => m.title.toLowerCase().includes(search.trim().toLowerCase()))
  if (sort === 'score') shown.sort(byScore) // the list already arrives sorted by title

  return (
    <>
      {featured && !search && (
        <section className="hero fade-up">
          {featured.imageUrl && <div className="backdrop" style={{ backgroundImage: `url("${featured.imageUrl}")` }} />}
          <div className="hero-content">
            <div className="hero-poster"><Poster key={featured.id} url={featured.imageUrl} title={featured.title} /></div>
            <div>
              <span className="pill mb-3">★ Top rated by critics</span>
              <h2 className="display-6 fw-bold">{featured.title}</h2>
              <p className="fs-5"><Score value={featured.averageScore} /></p>
              <Link to={`/movies/${featured.id}`} className="btn btn-accent">Read reviews</Link>
            </div>
          </div>
        </section>
      )}

      <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
        <h1 className="h3 fw-bold mb-0 me-auto">All movies</h1>
        <input
          type="search"
          className="form-control search"
          placeholder="Search movies…"
          aria-label="Search movies"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="btn-group" role="group" aria-label="Sort movies">
          {(['title', 'score'] as const).map((option) => (
            <button
              type="button"
              key={option}
              className={`btn btn-toggle ${sort === option ? 'active' : ''}`}
              aria-pressed={sort === option}
              onClick={() => setSort(option)}
            >
              {option === 'title' ? 'A–Z' : 'Top rated'}
            </button>
          ))}
        </div>
      </div>

      {loading && <GridSkeleton />}
      {!!error && <ErrorMessage>Couldn't load movies. Please try again later.</ErrorMessage>}
      {movies?.length === 0 && <p>No movies have been added yet.</p>}
      {!!movies?.length && shown.length === 0 && <p>No movies match “{search}”.</p>}

      <div className="movie-grid">
        {shown.map((movie, index) => (
          <Link
            key={movie.id}
            to={`/movies/${movie.id}`}
            className="movie-card fade-up"
            style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
          >
            <div className="poster-wrap">
              <Poster url={movie.imageUrl} title={movie.title} />
              {movie.averageScore !== null && (
                <span className="badge-score" aria-hidden="true">★ {movie.averageScore.toFixed(1)}</span>
              )}
            </div>
            <h2 className="h6 fw-semibold mt-2 mb-1">{movie.title}</h2>
            <div className="small"><Score value={movie.averageScore} /></div>
          </Link>
        ))}
      </div>
    </>
  )
}
