import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import {FILMS_URL} from './config'
import { useFetch } from './hooks/useFetch'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header title="Кінотека Ghibli" />
    <main>
    <h1>Фільми студії Ghibli</h1>
    </main>
    <Footer author="Mykhailo Tsymbal" />

    </>
  )
}

export default App
