import type { FHIRQuestionnaireItem, FHIRAnswerOption, AnswerValue } from '../types'
import QuestionItem from './QuestionItem'
import MatrixTable from './MatrixTable'

interface Props {
  pageItems: FHIRQuestionnaireItem[]
  answers: Record<string, AnswerValue>
  onAnswer: (linkId: string, value: AnswerValue) => void
  onBack: () => void
  onNext: () => void
  isFirst: boolean
  groups: FHIRQuestionnaireItem[]
}

function getSharedOptions(items: FHIRQuestionnaireItem[]): FHIRAnswerOption[] | null {
  const choices = items.filter((i) => i.type === 'choice')
  if (choices.length < 2 || choices.length !== items.length) return null
  const first = choices[0].answerOption
  if (!first || first.length === 0) return null
  const allSame = choices.every((item) => {
    const opts = item.answerOption
    if (!opts || opts.length !== first.length) return false
    return opts.every(
      (o, i) => o.valueCoding?.code === first[i].valueCoding?.code
    )
  })
  return allSame ? first : null
}

export default function GroupScreen({
  pageItems,
  answers,
  onAnswer,
  onBack,
  onNext,
  isFirst,
}: Props) {
  // If a single group, unwrap it; otherwise render items directly
  const isGroup = pageItems.length === 1 && pageItems[0].type === 'group'
  const groupTitle = isGroup ? pageItems[0].text : undefined
  const items: FHIRQuestionnaireItem[] = isGroup
    ? (pageItems[0].item ?? [])
    : pageItems

  // Separate display/instruction items from question items
  const displayItems = items.filter((i) => i.type === 'display')
  const questionItems = items.filter((i) => i.type !== 'display')

  // Check if matrix layout applies
  const sharedOptions = getSharedOptions(questionItems)

  return (
    <div className="group-screen">
      {groupTitle && <h3 className="group-title">{groupTitle}</h3>}

      {displayItems.map((item) => (
        <p key={item.linkId} className="group-instruction">{item.text}</p>
      ))}

      {sharedOptions ? (
        <MatrixTable
          items={questionItems}
          options={sharedOptions}
          answers={answers}
          onAnswer={onAnswer}
        />
      ) : (
        <div className="group-questions">
          {questionItems.map((item) => (
            <QuestionItem
              key={item.linkId}
              item={item}
              answers={answers}
              onAnswer={onAnswer}
            />
          ))}
        </div>
      )}

      <div className="group-nav">
        <button
          className="btn-secondary"
          onClick={isFirst ? onBack : onBack}
        >
          Back
        </button>
        <button className="btn-primary" onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  )
}
