
import React from 'react'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Product from './Pages/Product'
// import Ai from './Pages/Ai'
import NavBar from './Layout/NavBar'
import Footer from './Layout/Footer'

import Shop from './Pages/Shop'
import { Collections } from './Pages/Collection'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <>
    <NavBar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<Product />} />
        {/* <Route path='ai' element={<Ai />} /> */}
        <Route path='/collection' element={<Collections />} />
        <Route path='/shop' element={<Shop />} />
         <Route path='/shop/:collection' element={<Shop />} />
         <Route path="/about" element={<About />} />
         <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
   
    </>

  )
}

export default App