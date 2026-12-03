import { useState } from 'react'
import './App.css'
import {FILMS_URL} from './api/endpoints'
import { useFetch } from './hooks/useFetch'
import FilmCard from './components/FilmCard/FilmCard'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)
  const { data, isLoading, error, reload } = useFetch(FILMS_URL)

   if (isLoading) return <p>⏳ Завантажуємо фільми...</p>
if (error) return <p>⚠️ Не вдалося завантажити фільми: {error}</p>

const films = Array.isArray(data) ? data : []
 
  return (
    <main>
      <Header title="Кінотека Ghibli" />

      <h1>Фільми студії Ghibli</h1>
      <p>
        Отримано фільмів: {data.length} з {data.length}
      </p>

      <div className="film-grid">
        {films.map((film) => (
          <FilmCard key={film.id} film={film} />
        ))}
      </div>
      <Footer author="Mykhailo Tsymbal" />
    </main>
      
    
  )
}

export default App
