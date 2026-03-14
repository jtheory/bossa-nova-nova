import type { PronounLabel } from './schema'

// One filled value per slot id
export type SlotValues = Record<string, string>

export interface GenerationState {
  personA: PronounLabel
  personB: PronounLabel
  slots: SlotValues
}
