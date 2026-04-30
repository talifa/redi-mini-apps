import type { FHIRQuestionnaireItem, AnswerValue, FHIRCoding } from '../types'

interface Props {
  item: FHIRQuestionnaireItem
  answers: Record<string, AnswerValue>
  onAnswer: (linkId: string, value: AnswerValue) => void
  depth?: number
}

export default function QuestionItem({ item, answers, onAnswer, depth = 0 }: Props) {
  const val = answers[item.linkId]

  if (item.type === 'display') {
    return <p className="question-display">{item.text}</p>
  }

  if (item.type === 'group' && item.item) {
    return (
      <div className={`question-group depth-${depth}`}>
        {item.text && <p className="question-group-label">{item.text}</p>}
        {item.item.map((child) => (
          <QuestionItem
            key={child.linkId}
            item={child}
            answers={answers}
            onAnswer={onAnswer}
            depth={depth + 1}
          />
        ))}
      </div>
    )
  }

  if (item.type === 'string' || item.type === 'text') {
    return (
      <div className="question-row">
        {item.text && <label className="question-label">{item.text}</label>}
        <input
          className="question-input"
          type="text"
          value={typeof val === 'string' ? val : ''}
          maxLength={item.maxLength}
          onChange={(e) => onAnswer(item.linkId, e.target.value)}
        />
      </div>
    )
  }

  if (item.type === 'integer') {
    return (
      <div className="question-row">
        {item.text && <label className="question-label">{item.text}</label>}
        <input
          className="question-input question-input--short"
          type="number"
          value={typeof val === 'string' ? val : ''}
          onChange={(e) => onAnswer(item.linkId, e.target.value)}
        />
      </div>
    )
  }

  if (item.type === 'date') {
    return (
      <div className="question-row">
        {item.text && <label className="question-label">{item.text}</label>}
        <input
          className="question-input question-input--short"
          type="date"
          value={typeof val === 'string' ? val : ''}
          onChange={(e) => onAnswer(item.linkId, e.target.value)}
        />
      </div>
    )
  }

  if (item.type === 'boolean') {
    return (
      <div className="question-row">
        {item.text && <label className="question-label">{item.text}</label>}
        <div className="question-radios">
          {['Yes', 'No'].map((opt) => (
            <label key={opt} className="radio-label">
              <input
                type="radio"
                name={item.linkId}
                checked={val === opt}
                onChange={() => onAnswer(item.linkId, opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </div>
    )
  }

  if (item.type === 'choice' && item.answerOption) {
    return (
      <div className="question-row">
        {item.text && <label className="question-label">{item.text}</label>}
        <div className="question-radios">
          {item.answerOption.map((opt, i) => {
            const coding = opt.valueCoding
            const label = coding?.display || coding?.code || opt.valueString || String(i)
            const isSelected =
              typeof val === 'object'
                ? (val as FHIRCoding).code === coding?.code
                : val === label
            return (
              <label key={i} className="radio-label">
                <input
                  type="radio"
                  name={item.linkId}
                  checked={isSelected}
                  onChange={() => onAnswer(item.linkId, coding ?? label)}
                />
                {label}
              </label>
            )
          })}
        </div>
      </div>
    )
  }

  // fallback: treat as string
  return (
    <div className="question-row">
      {item.text && <label className="question-label">{item.text}</label>}
      <input
        className="question-input"
        type="text"
        value={typeof val === 'string' ? val : ''}
        onChange={(e) => onAnswer(item.linkId, e.target.value)}
      />
    </div>
  )
}
