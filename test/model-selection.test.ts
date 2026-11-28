import { describe, expect, it } from 'vitest'
import { buildModelLabels, modelKey, selectModel } from '../src/client/model-selection.js'
import type { ModelOption } from '../src/shared/protocol.js'

const official: ModelOption = { provider: 'deepseek-official', providerName: 'DeepSeek', id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash' }
const account: ModelOption = { provider: 'deepseek-account', providerName: 'DeepSeek', id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash' }
const other: ModelOption = { provider: 'provider-0', providerName: 'Provider 0', id: 'model-1', name: 'Model One' }

describe('model selection', () => {
  it('keeps a still-valid current choice before following the default', () => {
    expect(selectModel([official, account], modelKey(official), { provider: 'deepseek-account', model: 'deepseek-flash' })).toBe(modelKey(official))
  })

  it('follows the host default when there is no current choice', () => {
    expect(selectModel([official, account], '', { provider: 'deepseek-account', model: 'deepseek-flash' })).toBe(modelKey(account))
  })

  it('falls back to the first model when the preferred route is absent', () => {
    expect(selectModel([official, other], '', { provider: 'missing', model: 'missing' })).toBe(modelKey(official))
    expect(selectModel([], '', { provider: 'deepseek-account', model: 'deepseek-flash' })).toBe('')
  })

  it('disambiguates only duplicate labels and keeps provider ids otherwise', () => {
    expect(buildModelLabels([official, account, other])).toEqual([
      'DeepSeek-V4.1-Flash · DeepSeek（deepseek-official）',
      'DeepSeek-V4.1-Flash · DeepSeek（deepseek-account）',
      'Model One · Provider 0',
    ])
    expect(buildModelLabels([other])).toEqual(['Model One · Provider 0'])
  })
})
