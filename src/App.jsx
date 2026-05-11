import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Assessment from './pages/Assessment'
import './App.css'

function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-container" onClick={() => navigate('/assessment')}>
      <p className="home-text">Click here to watch simple animation!</p>
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assessment" element={<Assessment />} />
      </Routes>
    </Router>
  )
}

export default App