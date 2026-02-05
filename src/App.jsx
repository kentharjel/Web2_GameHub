import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Games from './pages/Games'
import Community from './pages/Community'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './Admin'

function App() {
  const [count, setCount] = useState(0)
  const currentPath = window.location.pathname;

  return (
    <div className="bg-black text-white min-vh-100 d-flex flex-column">
      <Navbar activePage={currentPath} />

      <main className="container flex-grow-1 py-5 mt-5 mb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/community" element={<Community />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App
