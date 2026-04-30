interface Props {
  title: string
  onStart: () => void
}

export default function IntroScreen({ title, onStart }: Props) {
  return (
    <div className="intro-screen">
      <h2 className="intro-title">{title}</h2>
      <p className="intro-subtitle">You were asked to complete the following questionnaire</p>
      <div className="intro-illustration">💊</div>
      <button className="btn-primary" onClick={onStart}>
        Start questionnaire
      </button>
    </div>
  )
}
