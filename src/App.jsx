import { useState } from 'react'
import './App.css'
import Home from './Pages/Home'
import Undefined from './Pages/Undefined'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='*' element={<Undefined />}/>
      </Routes>
    </Router>
  )
}

export default App
