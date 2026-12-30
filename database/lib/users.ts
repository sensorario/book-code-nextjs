import { scryptSync, timingSafeEqual } from 'node:crypto'

const salt = 'sale-di-prova'
const expectedHash = scryptSync('password-di-prova', salt, 64)

export function verifyCredentials(user: string, password: string) {
  if (user !== 'maria') {
    return false
  }

  const providedHash = scryptSync(password, salt, 64)
  return timingSafeEqual(providedHash, expectedHash)
}
