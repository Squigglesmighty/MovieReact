// The only file that talks to MovieAPI.
import type { MovieDetail, MovieSummary } from '../types'

const baseUrl = (import.meta.env.VITE_API_URL || 'https://localhost:7135/api').replace(/\/$/, '')

/** The shapes MovieAPI returns. */
interface ApiReview {
  id: number
  description: string
  rating: number
  createdDate: string
  createdByName: string
}

interface ApiMovie {
  id: number
  title: string
  imageUrl: string | null
  averageScore: number | null
  synopsis: string | null
  runtime: number
  releaseDate: string
  genre: { title: string } | null
  audienceRating: { title: string } | null
  reviews?: ApiReview[]
}

export class NotFoundError extends Error {}

async function get<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${baseUrl}${path}`, { signal })
  if (response.status === 404) throw new NotFoundError('Not found')
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  return response.json() as Promise<T>
}

function toSummary({ id, title, imageUrl, averageScore }: ApiMovie): MovieSummary {
  return { id, title, imageUrl, averageScore }
}

export async function getMovies(signal: AbortSignal): Promise<MovieSummary[]> {
  const movies = await get<ApiMovie[]>('/movies', signal)
  return movies.map(toSummary).sort((a, b) => a.title.localeCompare(b.title))
}

export async function getMovie(id: string, signal: AbortSignal): Promise<MovieDetail> {
  const movie = await get<ApiMovie>(`/movies/${encodeURIComponent(id)}`, signal)
  return {
    ...toSummary(movie),
    synopsis: movie.synopsis ?? '',
    runtime: movie.runtime,
    releaseDate: movie.releaseDate,
    genre: movie.genre?.title ?? '',
    audienceRating: movie.audienceRating?.title ?? '',
    reviews: (movie.reviews ?? []).map(({ createdByName, ...review }) => ({
      ...review,
      criticName: createdByName || 'Unknown critic',
    })),
  }
}
