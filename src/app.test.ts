import { describe, expect, it } from 'vitest'
import { click, one, testApplication } from 'ctrl-fx/testing'
import { application, initialState } from './app'

describe('counter', () => {
  it('increments count on click', () => {
    const app = testApplication(application, initialState)
      .run(click(one('button')))
    expect(app.state).toBe(1)
  })
})
