import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Resources from './pages/Resources'
import JobBoard from './pages/JobBoard'
import Contact from './pages/Contact'
import Legal from './pages/Legal'
import Founder from './pages/Founder'
import AboutCoop from './pages/AboutCoop'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/jobs" element={<JobBoard />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/founder" element={<Founder />} />
            <Route path="/about-co-op" element={<AboutCoop />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
