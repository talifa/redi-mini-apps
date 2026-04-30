interface StartScreenProps {
  onStart: () => void
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="screen start-screen">
      <button className="start-circle" onClick={onStart}>
        <svg viewBox="0 0 48 48" width="52" height="52" fill="none">
          <circle cx="24" cy="24" r="10" stroke="#76c4cb" strokeWidth="4"/>
          <path d="M24 10 A14 14 0 0 1 38 24" stroke="#76c4cb" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      </button>
      <p className="start-label">START BREAK</p>
    </div>
  )
}
