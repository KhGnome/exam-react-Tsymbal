function FilmCard({ film }) {
  return (
    <article className="film-card">
        <img src={film.image} alt={film.title} />
        <h2>{film.title}</h2>
        <p>{film.release_date} * {film.director}</p>
        <p>🍅 {film.rt_score} %</p>
    </article>
  )
}
export default FilmCard