import type { ModelOption, ModelPreference } from '../shared/protocol.js'

/** Select element values need one stable string per provider/model pair. */
export function modelKey(item: Pick<ModelOption, 'provider' | 'id'>): string {
  return `${item.provider}\u0000${item.id}`
}

/**
 * Keep a still-valid choice, otherwise follow the host's default model, and
 * only then fall back to the first advertised model.
 */
export function selectModel(models: ModelOption[], currentKey: string, preferred?: ModelPreference): string {
  if (currentKey && models.some(item => modelKey(item) === currentKey)) return currentKey
  if (preferred && models.some(item => item.provider === preferred.provider && item.id === preferred.model)) {
    return modelKey({ provider: preferred.provider, id: preferred.model })
  }
  return models[0] ? modelKey(models[0]) : ''
}

/**
 * Append the provider id only when two providers advertise the same label.
 * DSH can expose official and account routes under the same display name, and
 * a native select cannot show the difference otherwise.
 */
export function buildModelLabels(models: ModelOption[]): string[] {
  const base = models.map(item => `${item.name} · ${item.providerName}`)
  const counts = new Map<string, number>()
  for (const label of base) counts.set(label, (counts.get(label) ?? 0) + 1)
  return models.map((item, index) => {
    const label = base[index]!
    return (counts.get(label) ?? 0) > 1 ? `${label}（${item.provider}）` : label
  })
}
