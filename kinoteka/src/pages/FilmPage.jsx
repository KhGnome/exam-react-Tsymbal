import { Link, useParams } from 'react-router-dom'
import { getFilmUrl } from '../api/endpoints'
import { useFetch } from '../hooks/useFetch'

function formatDuration(minutesValue) {
  const totalMinutes = Number(minutesValue)
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) {
    return `${minutesValue ?? ''} хв`
  }
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (hours === 0) {
    return `${minutes} хв`
  }
  return `${hours} год ${minutes} хв`
}

function FilmPage() {
  const { id } = useParams()
  const { data: film, isLoading, error } = useFetch(getFilmUrl(id))

  if (isLoading) return <p>⏳ Завантажуємо фільм...</p>

  if (error) {
    const isNotFound = error.includes('404') || error.includes('Нічого не знайдено')
    return (
      <div>
        <h2>{isNotFound ? 'Фільм не знайдено' : 'Помилка завантаження'}</h2>
        <p>{isNotFound ? 'Можливо, посилання неправильне' : error}</p>
        <Link to="/">← До всіх фільмів</Link>
      </div>
    )
  }

  if (!film || !film.id) {
    return (
      <div>
        <h2>Фільм не знайдено</h2>
        <p>Можливо, посилання неправильне</p>
        <Link to="/">← До всіх фільмів</Link>
      </div>
    )
  }




  
  return (
    <article className="film-details">
      <Link to="/">← До всіх фільмів</Link>

      {film.movie_banner && (
        <img
          src={film.movie_banner}
          alt={`Банер фільму ${film.title}`}
          className="film-banner"
        />
      )}

      <div className="film-main-info">
        <img src={film.image} alt={film.title} className="film-poster" />

        <div>
          <h1>{film.title}</h1>
          <p>
            <strong>Оригінальна назва:</strong> {film.original_title}
          </p>
          <p>
            <strong>Режисер:</strong> {film.director}
          </p>
          <p>
            <strong>Продюсер:</strong> {film.producer}
          </p>
          <p>
            <strong>Рік:</strong> {film.release_date}
          </p>
          <p>
            <strong>Тривалість:</strong> {formatDuration(film.running_time)}
          </p>
          <p>
            <strong>Рейтинг:</strong> 🍅 {film.rt_score} %
          </p>
          <p>{film.description}</p>
        </div>
      </div>
    </article>
  )
}

export default FilmPage