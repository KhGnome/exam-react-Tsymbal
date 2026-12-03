// Усі адреси API в одному місці.
// Якщо Studio Ghibli API не відповідає — змініть USE_BACKUP на true:
// дані візьмуться із запасної папки public/backup (її дає викладач).
const USE_BACKUP = false

const BASE_URL = USE_BACKUP ? '/backup' : 'https://ghibliapi.vercel.app'
const EXTENSION = USE_BACKUP ? '.json' : ''

// Список усіх фільмів (масив із 22 об'єктів)
export const FILMS_URL = `${BASE_URL}/films${EXTENSION}`

// Один фільм за id
export function getFilmUrl(id) {
  return `${BASE_URL}/films/${id}${EXTENSION}`
}

// Вхід — тестовий сервер DummyJSON (як на занятті L20)
export const LOGIN_URL = 'https://dummyjson.com/auth/login'
