import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ClaseDetails from './pages/ClaseDetails'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clase/:id" element={<ClaseDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
  )
}