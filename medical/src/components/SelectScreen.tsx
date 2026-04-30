import type { FHIRQuestionnaire } from '../types'

interface Props {
  questionnaires: FHIRQuestionnaire[]
  onSelect: (q: FHIRQuestionnaire) => void
}

export default function SelectScreen({ questionnaires, onSelect }: Props) {
  return (
    <div className="select-screen">
      <div className="select-header">
        <span className="select-pill">💊</span>
        <h1>Medical Questionnaire App</h1>
        <p>Select a questionnaire to begin</p>
      </div>
      <div className="select-list">
        {questionnaires.length === 0 && (
          <p className="select-empty">No questionnaires found.</p>
        )}
        {questionnaires.map((q) => (
          <button key={q.id} className="select-item" onClick={() => onSelect(q)}>
            <span className="select-item-title">{q.title || q.name || q.id}</span>
            <span className="select-item-status">{q.status}</span>
            <span className="select-arrow">›</span>
          </button>
        ))}
      </div>
    </div>
  )
}
