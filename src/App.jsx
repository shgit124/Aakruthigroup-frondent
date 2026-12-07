import { useState } from 'react'
import {Route,Routes} from'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Features from './components/Features'
import HomeView from './components/Homeview'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
           <Navbar />



           <Routes>
            <Route path='/' element={<Home/>} />
             <Route path='/aboutpage' element={<About/>} />
              <Route path='/featurepage' element={<Features/>} />
              <Route path='/Homeviewpage' element={<HomeView/>} />
           <Route path='/contactpage' element={<Contact/>} />
           <Route path='/footer' element={<Footer/>} />

           </Routes>

                 <Footer />
    </>


  )
}

export default App
