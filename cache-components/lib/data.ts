import { cacheLife } from 'next/cache'

export async function getNews() {
  'use cache'
  cacheLife('hours')
  return [
    { id: 1, title: 'Prima notizia di prova' },
    { id: 2, title: 'Seconda notizia di prova' },
  ]
}
