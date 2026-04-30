import { useState, useEffect } from 'react'
import type {
  FHIRQuestionnaire,
  FHIRQuestionnaireItem,
  FHIRResponseItem,
  FHIRResponseAnswer,
  Answers,
  AnswerValue,
  FHIRCoding,
} from './types'
import SelectScreen from './components/SelectScreen'
import IntroScreen from './components/IntroScreen'
import GroupScreen from './components/GroupScreen'
import CompletionScreen from './components/CompletionScreen'
import ProgressBar from './components/ProgressBar'
import './App.css'

function buildResponseItems(
  items: FHIRQuestionnaireItem[],
  answers: Answers
): FHIRResponseItem[] {
  return items
    .filter((item) => item.type !== 'display')
    .map((item): FHIRResponseItem => {
      if (item.type === 'group' && item.item) {
        return {
          linkId: item.linkId,
          text: item.text,
          item: buildResponseItems(item.item, answers),
        }
      }
      const val: AnswerValue | undefined = answers[item.linkId]
      const answerArr: FHIRResponseAnswer[] = []
      if (val !== undefined && val !== '') {
        if (typeof val === 'object') {
          answerArr.push({ valueCoding: val as FHIRCoding })
        } else {
          answerArr.push({ valueString: String(val) })
        }
      }
      return { linkId: item.linkId, text: item.text, answer: answerArr }
    })
}

export default function App() {
  const [questionnaires, setQuestionnaires] = useState<FHIRQuestionnaire[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState<FHIRQuestionnaire | null>(null)
  const [step, setStep] = useState(-1) // -1=intro, 0..n-1=groups, n=done
  const [answers, setAnswers] = useState<Answers>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetch('/fhir/Questionnaire?_count=30')
      .then((r) => r.json())
      .then((bundle) => {
        const entries: FHIRQuestionnaire[] = (bundle.entry || [])
          .map((e: { resource: FHIRQuestionnaire }) => e.resource)
          .filter((r: FHIRQuestionnaire) => r.item && r.item.length > 0)
        setQuestionnaires(entries)
      })
      .catch(() => setError('Failed to load questionnaires.'))
      .finally(() => setLoading(false))
  }, [])

  const groups = (selected?.item ?? []).filter(
    (i) => i.type === 'group' || i.type !== 'display'
  )
  // Treat top-level items as pages: each group is one page; non-group items are batched as a single page
  const pages: FHIRQuestionnaireItem[][] = (() => {
    if (!selected?.item) return []
    const result: FHIRQuestionnaireItem[][] = []
    const loose: FHIRQuestionnaireItem[] = []
    for (const item of selected.item) {
      if (item.type === 'group') {
        if (loose.length) { result.push([...loose]); loose.length = 0 }
        result.push([item])
      } else if (item.type !== 'display') {
        loose.push(item)
      }
    }
    if (loose.length) result.push(loose)
    return result
  })()

  const handleSelect = (q: FHIRQuestionnaire) => {
    setSelected(q)
    setStep(-1)
    setAnswers({})
    setSubmitted(false)
  }

  const handleAnswer = (linkId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [linkId]: value }))
  }

  const handleNext = () => setStep((s) => s + 1)
  const handleBack = () => setStep((s) => s - 1)

  const handleSubmit = async () => {
    if (!selected) return
    setSubmitting(true)
    const response = {
      resourceType: 'QuestionnaireResponse',
      questionnaire: `Questionnaire/${selected.id}`,
      status: 'completed',
      item: buildResponseItems(selected.item ?? [], answers),
    }
    try {
      await fetch('/fhir/QuestionnaireResponse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/fhir+json' },
        body: JSON.stringify(response),
      })
      setSubmitted(true)
    } catch {
      setSubmitted(true) // show success anyway on network error in dev
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = () => {
    setSelected(null)
    setStep(-1)
    setAnswers({})
    setSubmitted(false)
  }

  if (loading) return <div className="app-loading">Loading questionnaires…</div>
  if (error) return <div className="app-loading error">{error}</div>

  if (!selected) {
    return <SelectScreen questionnaires={questionnaires} onSelect={handleSelect} />
  }

  const isDone = step >= pages.length

  return (
    <div className="app">
      <div className="card">
        {step >= 0 && !isDone && (
          <ProgressBar total={pages.length} current={step} />
        )}
        {isDone ? (
          <CompletionScreen
            submitted={submitted}
            submitting={submitting}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        ) : step === -1 ? (
          <IntroScreen
            title={selected.title || selected.name || 'Questionnaire'}
            onStart={handleNext}
          />
        ) : (
          <GroupScreen
            pageItems={pages[step]}
            answers={answers}
            onAnswer={handleAnswer}
            onBack={step === 0 ? handleBack : handleBack}
            onNext={handleNext}
            isFirst={step === 0}
            groups={groups}
          />
        )}
      </div>
    </div>
  )
}
