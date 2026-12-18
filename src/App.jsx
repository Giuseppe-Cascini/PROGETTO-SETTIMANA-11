
import { Route, Routes } from 'react-router'
import './App.css'
import Layout from './components/Layout'
import Home from './pages/Home'
import Preferiti from './pages/Preferiti'
import Risultati from './pages/Risultati'
import NotFound from './pages/NotFound'


function App() {


  return (
    <>
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='preferiti' element={<Preferiti />} />
          <Route path='search/:ricerca' element={<Risultati />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
