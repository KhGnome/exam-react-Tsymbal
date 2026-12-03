import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section>
      <h2>Сторінку не знайдено (404)</h2>
      <p>Можливо, посилання неправильне або сторінка була переміщена.</p>
      <Link to="/">← До всіх фільмів</Link>
    </section>
  )
}

export default NotFoundPage