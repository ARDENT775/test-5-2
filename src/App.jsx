import './App.css'
import { useState } from 'react'
import { Routes, Route, Navigate,} from "react-router-dom";
import TaskManagerPage from './pages/TaskManagerPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import TaskEditPage from './pages/TaskEditPage.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path='/' element={<TaskManagerPage />} />
      <Route path='/about' element={<AboutPage />} />
      <Route path='/tasks/:id' element={<TaskEditPage />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}

export default App
