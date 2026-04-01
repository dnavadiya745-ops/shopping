import React from 'react'
import ProductBar from '../components/ProductBar'
import HeroSection from '../components/Home/HeroSection'
import DetailsBar from '../components/Home/DetailsBar'
import CategoryBar from '../components/Home/CategoryBar'
import Offer from '../components/Home/Offer'
import DealBar from '../components/Home/dealBar'
import Newsletter from '../components/Home/NewsLetter'
import DiscontBar from '../components/Home/DiscontBar'



const Home = () => {
  return (
    <>
      <HeroSection />
      <DetailsBar />
      <CategoryBar />
      <ProductBar />
      <Offer />
     <DealBar />
     <DiscontBar />
     <Newsletter />
    
    </>
  )
}

export default Home;