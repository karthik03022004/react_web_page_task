// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Body from './components/Body'
import Product from './components/Product'
import List from './components/List'
import Footer from './components/Footer'

function App() {
  // const [count, setCount] = useState(0)

  return <div>
    <Navbar/>
    <Body/>
    <Product/>
    <List/>
    <Footer/>
  </div>
}

export default App
