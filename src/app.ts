import { makeDom } from 'ctrl-fx/dom'
import { makeEffects } from 'ctrl-fx/effects'

const { button_, div_, p_ } = makeDom<number, never>()
const { updateState } = makeEffects<number, never>()

export const application = (count: number) =>
  div_(
    p_(`Click count: ${count}`),
    button_('Click Me').onClick(updateState(count => count + 1)),
  )

export const initialState = 0
