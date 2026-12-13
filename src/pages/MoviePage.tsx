import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getMovie, NotFoundError } from '../api/movies'
import Poster from '../components/Poster'
import Score from '../components/Score'
import { DetailSkeleton, ErrorMessage } from '../components/Status'
import { useFetch } from '../useFetch'

function formatDate(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function MoviePage() {
  const { id = '' } = useParams()
  const { data: movie, error, loading } = useFetch(id, (signal) => getMovie(id, signal))

  // start each movie at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const facts = movie
    ? [movie.genre, movie.audienceRating, movie.runtime ? `${movie.runtime} min` : '', formatDate(movie.releaseDate)].filter(Boolean)
    : []

  return (
    <>
      <Link to="/" className="back-link">← All movies</Link>
      {loading && <DetailSkeleton />}
      {!!error && (
        <ErrorMessage>
          {error instanceof NotFoundError ? "That movie doesn't exist." : "Couldn't load this movie. Please try again later."}
        </ErrorMessage>
      )}

      {movie && (
        <div className="fade-up">
          <section className="hero">
            {movie.imageUrl && <div className="backdrop" style={{ backgroundImage: `url("${movie.imageUrl}")` }} />}
            <div className="hero-content">
              <div className="hero-poster hero-poster-lg">
                {/* key resets the "image failed" state when moving between movies */}
                <Poster key={movie.id} url={movie.imageUrl} title={movie.title} />
              </div>
              <div>
                <h1 className="display-6 fw-bold">{movie.title}</h1>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  {facts.map((fact) => <span className="pill" key={fact}>{fact}</span>)}
                </div>
                <p className="fs-5 mb-3"><Score value={movie.averageScore} /></p>
                <p className="mb-0 synopsis">{movie.synopsis}</p>
              </div>
            </div>
          </section>

          <h2 className="h4 fw-bold mb-3">
            Critic reviews <span className="pill ms-1">{movie.reviews.length}</span>
          </h2>
          {movie.reviews.length === 0 && <p>No critic has reviewed this movie yet.</p>}
          <div className="row row-cols-1 row-cols-lg-2 g-3">
            {movie.reviews.map((review) => (
              <div className="col" key={review.id}>
                <article className="card h-100">
                  <div className="card-body">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span className="avatar" aria-hidden="true">{review.criticName.charAt(0).toUpperCase()}</span>
                      <div>
                        <h3 className="h6 fw-semibold mb-0">{review.criticName}</h3>
                        <small className="text-body-secondary">{formatDate(review.createdDate)}</small>
                      </div>
                    </div>
                    <div className="small mb-2"><Score value={review.rating} /></div>
                    <p className="review-text mb-0">{review.description}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
