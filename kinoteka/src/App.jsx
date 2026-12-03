import { useState } from 'react'
import './App.css'
import {FILMS_URL} from './api/endpoints'
import { useFetch } from './hooks/useFetch'
import FilmCard from './components/FilmCard/FilmCard'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import FilmFilters from './components/FilmFilters/FilmFilters'

const initialFilters = {
  search: '',
  director: 'all',
  sort: 'old',
}

function App() {
  const [count, setCount] = useState(0)
  const { data, isLoading, error, reload } = useFetch(FILMS_URL)
  const [filters, setFilters] = useState(initialFilters)

   if (isLoading) return <p>⏳ Завантажуємо фільми...</p>
if (error) return <p>⚠️ Не вдалося завантажити фільми: {error}</p>

const films = Array.isArray(data) ? data : []
const totalFilms = films.length

function handleFilterChange(event) {
  const { name, value } = event.target
  setFilters((prevFilters) => ({
    ...prevFilters,
    [name]: value,
  }))
}function handleResetFilters() {
  setFilters(initialFilters)
}
const normalizedSearch = filters.search.trim().toLowerCase()
const filteredFilms = films.filter((film) => {
  const matchesSearch = !normalizedSearch || String(film.title || '').toLowerCase().includes(normalizedSearch)
  let matchesDirector = true
  if (filters.director === 'Hayao Miyazaki') {
    matchesDirector = film.director === 'Hayao Miyazaki'
  } else if (filters.director === 'Isao Takahata') {
    matchesDirector = film.director === 'Isao Takahata'
  } else if (filters.director === 'other') {
    matchesDirector = film.director !== 'Hayao Miyazaki' && film.director !== 'Isao Takahata'
  }
  return matchesSearch && matchesDirector
})

const sortedFilms = [...filteredFilms].sort((a, b) => {
  if (filters.sort === 'new') {
    return Number(b.release_date) - Number(a.release_date)
  }if (filters.sort === 'rating') {
    return Number(b.rt_score) - Number(a.rt_score)
  }
  return Number(a.release_date) - Number(b.release_date)
})

 
  return (
    <>
    <main>
      <Header title="Кінотека Ghibli" />

      <h1>Фільми студії Ghibli</h1>
      <FilmFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
        />
      <p>
        Отримано фільмів: {sortedFilms.length} з {totalFilms}
      </p>

      {sortedFilms.length === 0 ? (
        <p>фільми не знайдено.</p>
      ) : (
      <div className="film-grid">
        {sortedFilms.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
  )}
      
    </main>
    <Footer author="Mykhailo Tsymbal" />
      </>
    
  )
}

export default App
