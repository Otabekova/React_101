import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Cart from './components/Cart'
import { Route, Routes } from 'react-router'
import Shop from './components/Shop'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar></Navbar>
    <Routes>
      <Route path='/' element={< Home/>}></Route>
      <Route path='/about' element={< About/>}></Route>
      <Route path='/cart' element={< Cart/>}></Route>
      <Route path='/shop' element={< Shop/>}></Route>
    </Routes>
     
    </>
  )
}

export default App;
