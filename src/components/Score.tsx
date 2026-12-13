export default function Score({ value }: { value: number | null }) {
  if (value === null) return <span className="text-body-secondary">No reviews yet</span>

  const text = Number(value.toFixed(1)) // 4 stays "4", 4.5 stays "4.5"

  return (
    <span className="score">
      {/* gold stars are clipped to the exact score, so 4.5 shows half a star */}
      <span className="star-bar" aria-hidden="true">
        ★★★★★
        <span style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
      </span>
      {text} out of 5
    </span>
  )
}
