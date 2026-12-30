'use server'

export type SubscribeState = {
  errors?: { name?: string; email?: string }
  message?: string
}

export async function subscribe(
  previousState: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()

  const errors: NonNullable<SubscribeState['errors']> = {}
  if (name.length < 2) {
    errors.name = 'Il nome deve avere almeno 2 caratteri.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "L'email non sembra valida."
  }
  if (errors.name || errors.email) {
    return { errors }
  }

  await new Promise((resolve) => setTimeout(resolve, 1500))

  return { message: `Grazie ${name}, ti abbiamo iscritto con ${email}.` }
}
