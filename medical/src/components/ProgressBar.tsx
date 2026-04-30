interface Props {
  total: number
  current: number
}

export default function ProgressBar({ total, current }: Props) {
  return (
    <div className="progress-bar">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`progress-segment ${i <= current ? 'filled' : ''}`}
        />
      ))}
    </div>
  )
}
