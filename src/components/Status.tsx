/** Grey shimmering cards shown while the movie list loads. */
export function GridSkeleton() {
  return (
    <div className="movie-grid" role="status" aria-label="Loading movies">
      {Array.from({ length: 10 }, (_, i) => <div className="poster skeleton" key={i} />)}
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="row g-4" role="status" aria-label="Loading movie">
      <div className="col-8 col-md-4 col-lg-3 mx-auto"><div className="poster skeleton" /></div>
      <div className="col-12 col-md-8 col-lg-9">
        <div className="skeleton mb-3" style={{ height: '3rem', width: '60%' }} />
        <div className="skeleton" style={{ height: '10rem' }} />
      </div>
    </div>
  )
}

export function ErrorMessage({ children }: { children: string }) {
  return <div className="alert alert-danger" role="alert">{children}</div>
}
