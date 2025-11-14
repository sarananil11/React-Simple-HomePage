import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ImageSection from './components/ImageSection'
import CardSection from './components/CardSection'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <ImageSection/> 
      <CardSection/>
      <Footer/>
    </>
  )
}

export default App
