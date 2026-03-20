import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import AboutPage from './pages/AboutPage/AboutPage'
import WorksPage from './pages/WorksPage/WorksPage'
import ContactPage from './pages/ContactPage/ContactPage'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <Router>
      <div className='app'>
        <Header />
        <Routes>
          <Route path='/' element={<HomePage />}/>
          <Route path='/about' element={<AboutPage />}/>
          <Route path='/works' element={<WorksPage />}/>
          <Route path='/contact' element={<ContactPage />}/>
        </Routes>
        <Footer />
      </div>
      
    </Router>
  )
}

export default App
