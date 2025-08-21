import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Menu from './Menu'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import Single from './Single'
import Multiple from './Multiple'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    <Menu></Menu>

    <Routes>
    
        <Route path='/' element={ <Home /> }></Route>
        <Route path='/Single' element={<Single/>}></Route>
        <Route path='/Multiple' element={<Multiple/>}></Route>

    </Routes>

      
    </>
  )
}

export default App
