import { Route,Routes } from 'react-router-dom'
import './App.css'
import Nav from './components/Nav'
import Home from './pages/Home'
import Advantage from './pages/Advantage'
import Features from './pages/Features'
import Components from './pages/Components'
import Footer from './components/Footer'
import Purchase from './pages/Purchase'


function App() {


  return (
    <>
    <Nav/>
    <Routes>
      <Route path='/'element={<Home/>}/>
      <Route path='/advantage'element={<Advantage/>}/>
      <Route path='/features'element={<Features/>}/>
      <Route path='/components'element={<Components/>}/>
      <Route path='/purchase'element={<Purchase/>}/>

    </Routes>
    <Footer/>
    
    
      
    </>
  )
}

export default App
