import { createHmac, timingSafeEqual } from 'node:crypto'

function secret() {
  const value = process.env.SESSION_SECRET
  if (!value) {
    throw new Error('SESSION_SECRET non è impostata')
  }
  return value
}

function sign(user: string) {
  return createHmac('sha256', secret()).update(user).digest('hex')
}

export function createSession(user: string) {
  return `${user}.${sign(user)}`
}

export function readSession(value: string | undefined): string | null {
  if (!value) {
    return null
  }

  const separator = value.lastIndexOf('.')
  if (separator === -1) {
    return null
  }

  const user = value.slice(0, separator)
  const receivedSignature = Buffer.from(value.slice(separator + 1))
  const expectedSignature = Buffer.from(sign(user))

  if (receivedSignature.length !== expectedSignature.length) {
    return null
  }

  return timingSafeEqual(receivedSignature, expectedSignature) ? user : null
}
