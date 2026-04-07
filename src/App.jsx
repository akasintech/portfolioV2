import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/home'
import Projects from './pages/pow'
import { useEffect } from 'react'

export default function App() {
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/PoW" element={<Projects />} />
    </Routes>

  )

}


