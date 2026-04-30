export interface FHIRCoding {
  system?: string
  code?: string
  display?: string
}

export interface FHIRAnswerOption {
  valueCoding?: FHIRCoding
  valueString?: string
  valueInteger?: number
}

export interface FHIRExtension {
  url: string
  valueString?: string
}

export interface FHIRQuestionnaireItem {
  linkId: string
  text?: string
  type: string
  required?: boolean
  repeats?: boolean
  maxLength?: number
  answerOption?: FHIRAnswerOption[]
  item?: FHIRQuestionnaireItem[]
  extension?: FHIRExtension[]
}

export interface FHIRQuestionnaire {
  resourceType: string
  id: string
  title?: string
  name?: string
  description?: string
  status: string
  item?: FHIRQuestionnaireItem[]
}

export interface FHIRBundle {
  resourceType: string
  entry?: Array<{ resource: FHIRQuestionnaire; fullUrl?: string }>
  total?: number
}

export type AnswerValue = string | FHIRCoding

export type Answers = Record<string, AnswerValue>

export interface FHIRResponseAnswer {
  valueString?: string
  valueCoding?: FHIRCoding
  valueInteger?: number
  valueBoolean?: boolean
}

export interface FHIRResponseItem {
  linkId: string
  text?: string
  answer?: FHIRResponseAnswer[]
  item?: FHIRResponseItem[]
}

export interface FHIRQuestionnaireResponse {
  resourceType: 'QuestionnaireResponse'
  questionnaire?: string
  status: 'completed'
  item: FHIRResponseItem[]
}
