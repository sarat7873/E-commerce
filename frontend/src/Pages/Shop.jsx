import React from 'react'
import Hero from '../Components/Hero/Hero'
import Popular from '../Components/Popular/Popular'
import Popular2 from '../Components/Popular2/Popular2'
import Popular3 from '../Components/Popular3/Popular3'
import Offers from '../Components/Offers/Offers'
import NewCollections from '../Components/NewCollections/NewCollections'
import Newsletter from '../Components/NewsLetter/NewsLetter'
import Footer from '../Components/Footer/Footer'


const Shop = () => {
  return (
    <div>
     <Hero/>
     <Popular/>
     <Popular2/>
     <Popular3/>
     <Offers/>
     <NewCollections/>
     <Newsletter/>
     <Footer/>
    </div>
  )
}

export default Shop