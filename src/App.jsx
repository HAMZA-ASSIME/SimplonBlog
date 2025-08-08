import { useState } from 'react'
import HeaderCom from './components/HeaderCom'
import './App.css'

import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/Homepage'
import PostDetail from './pages/PostDetail';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/post/:id" element={<PostDetail />} />
    </Routes>
    
  )
}

export default App
