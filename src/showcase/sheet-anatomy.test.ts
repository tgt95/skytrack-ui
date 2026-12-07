import { describe, expect, it } from 'vitest'
import { sheetAnatomyByComponent } from './sheet-anatomy'

describe('sheet anatomy facts', () => {
  it('records source provenance and class-based values for each fact', () => {
    for (const facts of Object.values(sheetAnatomyByComponent)) {
      expect(facts.length).toBeGreaterThan(0)
      for (const fact of facts) {
        expect(fact.value).not.toMatch(/\d+\s+pixels?/i)
        expect(fact.source.length).toBeGreaterThan(0)
        for (const source of fact.source) expect(source).toMatch(/^src\//)
      }
    }
  })

  it('returns no anatomy facts for components without reviewed mappings', () => {
    expect(sheetAnatomyByComponent['empty-state']).toBeUndefined()
  })
})
