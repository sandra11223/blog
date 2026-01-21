import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import Register from './Register'
import Add from './Add'
import View from './View'

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/login"element={<Login/>}/>
        <Route path='/register'element={<Register/>}/>
        {/* <Route path='/blog'element={<Blogs/>}/> */}
        <Route path='/add'element={<Add/>}/>
        <Route path='/view'element={<View/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App