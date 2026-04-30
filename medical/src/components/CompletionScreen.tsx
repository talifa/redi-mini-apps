interface Props {
  submitted: boolean
  submitting: boolean
  onSubmit: () => void
  onReset: () => void
}

export default function CompletionScreen({ submitted, submitting, onSubmit, onReset }: Props) {
  if (submitted) {
    return (
      <div className="completion-screen">
        <div className="completion-icon">✅</div>
        <h2 className="completion-title">Response submitted!</h2>
        <p className="completion-text">
          Your answers have been sent to the FHIR server. Thank you for completing the questionnaire.
        </p>
        <button className="btn-primary" onClick={onReset}>
          Back to selection
        </button>
      </div>
    )
  }

  return (
    <div className="completion-screen">
      <div className="completion-icon">🌿</div>
      <h2 className="completion-title">Great, you have now completed the questionnaire!</h2>
      <p className="completion-text">
        Studies show that regular check-ins help to improve your physical and mental health.
      </p>
      <button className="btn-primary" onClick={onSubmit} disabled={submitting}>
        {submitting ? 'Sending…' : 'Submit'}
      </button>
    </div>
  )
}
