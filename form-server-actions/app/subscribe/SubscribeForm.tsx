'use client'

import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { subscribe, type SubscribeState } from './actions'

const initialState: SubscribeState = {}

function SubmitButton() {
  const { pending } = useFormStatus()

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Invio in corso...' : 'Iscriviti'}
    </button>
  )
}

export default function SubscribeForm() {
  const [state, formAction] = useActionState(subscribe, initialState)

  return (
    <form action={formAction}>
      <p>
        <label>
          Nome <input name="name" type="text" />
        </label>
        {state.errors?.name && <span role="alert"> {state.errors.name}</span>}
      </p>
      <p>
        <label>
          Email <input name="email" type="text" />
        </label>
        {state.errors?.email && <span role="alert"> {state.errors.email}</span>}
      </p>
      <SubmitButton />
      {state.message && <p>{state.message}</p>}
    </form>
  )
}
