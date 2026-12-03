import { Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'

function MainLayout(){
  return (
    <>
      <Header title="Кінотека Ghibli" />
      <main>
        <Outlet />
      </main>
      <Footer author="Mykhailo Tsymbal" />
    </>
  )
}



export default MainLayout