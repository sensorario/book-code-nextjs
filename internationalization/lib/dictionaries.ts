export const languages = ['it', 'en'] as const
export type Language = (typeof languages)[number]

export const texts = {
  it: { title: 'Benvenuti', greeting: 'Ciao dal sito in italiano.' },
  en: { title: 'Welcome', greeting: 'Hello from the English site.' },
} satisfies Record<Language, { title: string; greeting: string }>

export function isLanguage(value: string): value is Language {
  return (languages as readonly string[]).includes(value)
}
