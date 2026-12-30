const users = new Map<string, string>([['1', 'Maria']])

export function findUser(id: string) {
  return users.get(id)
}

export function setUserName(id: string, name: string) {
  users.set(id, name)
}
