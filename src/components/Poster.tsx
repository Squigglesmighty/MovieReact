import { useState } from 'react'

export default function Poster({ url, title, className = '' }: { url: string | null; title: string; className?: string }) {
  const [failed, setFailed] = useState(false)

  if (!url || failed) {
    return (
      <div className={`poster d-flex align-items-center justify-content-center bg-secondary text-white text-center p-3 ${className}`}>
        No poster
      </div>
    )
  }
  return <img src={url} alt={`Poster for ${title}`} className={`poster ${className}`} loading="lazy" onError={() => setFailed(true)} />
}
