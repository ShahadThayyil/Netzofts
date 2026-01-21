import React from 'react'
import Home from './pages/Home.jsx'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer.jsx'
const App = () => {
  return (
    <div>
      <Navbar />
      <Home />
      <Footer />
    </div>
  )
}

export default App