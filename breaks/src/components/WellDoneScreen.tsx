interface WellDoneScreenProps {
  onContinue: () => void
}

export default function WellDoneScreen({ onContinue }: WellDoneScreenProps) {
  return (
    <div className="screen welldone-screen">
      <div className="welldone-card">
        <div className="welldone-icon">🏆</div>
        <h1 className="welldone-title">Well done</h1>
        <p className="welldone-text">
          Studies show that regular breaks help to focus during work and
          improve your physical and mental health.
        </p>
        <button className="outline-btn" onClick={onContinue}>
          Continue
        </button>
      </div>
    </div>
  )
}
