export interface MovieSummary {
  id: number
  title: string
  imageUrl: string | null
  /** null when the movie has no published reviews */
  averageScore: number | null
}

export interface Review {
  id: number
  description: string
  rating: number
  createdDate: string
  criticName: string
}

export interface MovieDetail extends MovieSummary {
  synopsis: string
  runtime: number
  releaseDate: string
  genre: string
  audienceRating: string
  reviews: Review[]
}
