import type { FHIRQuestionnaireItem, FHIRAnswerOption, AnswerValue, FHIRCoding } from '../types'

interface Props {
  items: FHIRQuestionnaireItem[]
  options: FHIRAnswerOption[]
  answers: Record<string, AnswerValue>
  onAnswer: (linkId: string, value: AnswerValue) => void
}

export default function MatrixTable({ items, options, answers, onAnswer }: Props) {
  return (
    <div className="matrix-wrap">
      <table className="matrix-table">
        <thead>
          <tr>
            <th className="matrix-question-col" />
            {options.map((opt, i) => {
              const label = opt.valueCoding?.display || opt.valueCoding?.code || String(i)
              return <th key={i} className="matrix-option-col">{label}</th>
            })}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const val = answers[item.linkId]
            return (
              <tr key={item.linkId}>
                <td className="matrix-question-text">{item.text}</td>
                {options.map((opt, i) => {
                  const coding = opt.valueCoding
                  const label = coding?.display || coding?.code || String(i)
                  const isSelected =
                    typeof val === 'object'
                      ? (val as FHIRCoding).code === coding?.code
                      : val === label
                  return (
                    <td key={i} className="matrix-radio-cell">
                      <input
                        type="radio"
                        name={item.linkId}
                        checked={isSelected}
                        onChange={() => onAnswer(item.linkId, coding ?? label)}
                      />
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
