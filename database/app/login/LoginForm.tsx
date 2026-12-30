'use client'

import { useActionState } from 'react'
import { logIn, type LoginState } from './actions'

const initialState: LoginState = {}

export default function LoginForm() {
  const [state, formAction] = useActionState(logIn, initialState)

  return (
    <form action={formAction}>
      <p>
        <label>
          Utente <input name="user" type="text" />
        </label>
      </p>
      <p>
        <label>
          Password <input name="password" type="password" />
        </label>
      </p>
      <button type="submit">Accedi</button>
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  )
}
